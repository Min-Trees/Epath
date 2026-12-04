'use client'

/**
 * RichTextEditor - TipTap-based editor used across admin pages.
 *
 * Features (core set):
 *   - Bold, Italic, Underline, Strike
 *   - Headings (H1, H2, H3), Paragraph
 *   - Bullet / Ordered lists
 *   - Link
 *   - Undo / Redo
 *
 * Output: HTML string (stored as-is in CMS LocalizedString fields).
 *
 * Multilang:
 *   - When `multilang` is true the editor renders one toolbar + content
 *     per locale (vi/en) stacked vertically.
 *
 * Drafts:
 *   - Auto-saves content to localStorage whenever the user edits.
 *   - On mount, if a saved draft exists for the same `draftKey`, it is
 *     restored (with a "Có bản nháp" banner + Restore/Discard buttons).
 *   - Calling `markSaved()` clears the draft and hides the banner.
 */
import { useRef, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import Image from '@tiptap/extension-image'
import { DOMParser as ProseMirrorDOMParser } from 'prosemirror-model'
import type { Editor } from '@tiptap/react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useDraft } from '@/lib/use-draft'
import { semanticColors } from '@/lib/design-tokens'
import { cleanWordHtml } from '@/lib/word-html'
import { convertDocxToHtml } from '@/lib/docx-to-html'
import { MediaLibraryPicker } from './media-library-picker'

export interface RichTextEditorProps {
  /** Field key, used to namespace localStorage drafts. */
  draftKey: string
  /** Current value (HTML string). Empty string for new content. */
  value: string
  /** Called on every change with the new HTML. */
  onChange: (html: string) => void
  /** Placeholder text when the editor is empty. */
  placeholder?: string
  /** Optional min-height for the editor surface. */
  minHeight?: string
  /** Disable all controls. */
  disabled?: boolean
}

const ToolbarButton = ({
  active,
  onClick,
  disabled,
  title,
  children,
}: {
  active?: boolean
  onClick: () => void
  disabled?: boolean
  title: string
  children: React.ReactNode
}) => (
  <button
    type="button"
    onMouseDown={(e) => e.preventDefault()}
    onClick={onClick}
    disabled={disabled}
    title={title}
    aria-label={title}
    className={cn(
      'h-7 min-w-[28px] px-1.5 inline-flex items-center justify-center rounded border text-xs font-medium transition-colors',
      active
        ? 'bg-[#3A53A3] text-white border-[#3A53A3]'
        : 'bg-white text-[#231F20] border-[#e5e7eb] hover:bg-[#F8F9FA]'
    )}
    style={disabled ? { opacity: 0.4, cursor: 'not-allowed' } : undefined}
  >
    {children}
  </button>
)

/**
 * Thay ảnh base64 (data-URI) trong HTML bằng URL S3 sau khi upload.
 * Ảnh copy từ Word thường là data-URI → không được lưu vào Firestore.
 */
async function replaceDataUrisWithUploaded(html: string): Promise<string> {
  const dataUris = Array.from(
    html.matchAll(/src\s*=\s*"(data:image\/[^"]+)"/gi)
  ).map((m) => m[1])
  if (dataUris.length === 0) return html

  let result = html
  for (const dataUri of dataUris) {
    try {
      const res = await fetch(dataUri)
      const blob = await res.blob()
      if (!blob.type.startsWith('image/')) continue
      const ext = blob.type.split('/')[1] || 'png'
      const file = new File([blob], `pasted-${Date.now()}.${ext}`, {
        type: blob.type,
      })
      const fd = new FormData()
      fd.append('file', file)
      fd.append('folder', 'richtext')
      const up = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      if (!up.ok) continue
      const data = await up.json()
      const url = data?.media?.url
      if (url) {
        result = result.split(dataUri).join(url)
      }
    } catch {
      // Bỏ qua ảnh lỗi, giữ nguyên phần còn lại
    }
  }
  return result
}

function Toolbar({ editor }: { editor: Editor | null }) {
  const docxInputRef = useRef<HTMLInputElement>(null)
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false)
  if (!editor) return null
  const setLink = () => {
    const prev = editor.getAttributes('link').href as string | undefined
    const url = window.prompt('URL (để trống để bỏ liên kết):', prev ?? 'https://')
    if (url === null) return
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  /**
   * Dán nội dung từ clipboard (Word / Google Docs / web).
   * Đọc `text/html` nếu có, làm sạch rồi chèn vào vị trí con trỏ.
   */
  const pasteFromClipboard = async () => {
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        if (item.types.includes('text/html')) {
          const blob = await item.getType('text/html')
          const html = await blob.text()
          editor
            .chain()
            .focus()
            .insertContent(cleanWordHtml(html))
            .run()
          return
        }
      }
      // Không có HTML → dán text thuần
      const text = await navigator.clipboard.readText()
      if (text) editor.chain().focus().insertContent(text).run()
    } catch {
      // Clipboard API bị chặn (không có quyền) → hãy dùng Ctrl+V thường
      editor.commands.focus()
    }
  }

  return (
    <div
      className="flex flex-wrap items-center gap-1 p-2 border-b bg-[#F8F9FA] rounded-t"
      style={{ borderColor: 'rgba(35,31,32,0.1)' }}
    >
      <ToolbarButton
        title="Undo"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
      >
        <span>↶</span>
      </ToolbarButton>
      <ToolbarButton
        title="Redo"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
      >
        <span>↷</span>
      </ToolbarButton>
      <div className="w-px h-4 bg-[#e5e7eb] mx-1" />
      <ToolbarButton
        title="Đoạn văn"
        active={editor.isActive('paragraph')}
        onClick={() => editor.chain().focus().setParagraph().run()}
      >
        <span>P</span>
      </ToolbarButton>
      <ToolbarButton
        title="Heading 1"
        active={editor.isActive('heading', { level: 1 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      >
        <span>H1</span>
      </ToolbarButton>
      <ToolbarButton
        title="Heading 2"
        active={editor.isActive('heading', { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <span>H2</span>
      </ToolbarButton>
      <ToolbarButton
        title="Heading 3"
        active={editor.isActive('heading', { level: 3 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      >
        <span>H3</span>
      </ToolbarButton>
      <div className="w-px h-4 bg-[#e5e7eb] mx-1" />
      <ToolbarButton
        title="Bold"
        active={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <span className="font-bold">B</span>
      </ToolbarButton>
      <ToolbarButton
        title="Italic"
        active={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <span className="italic font-serif">I</span>
      </ToolbarButton>
      <ToolbarButton
        title="Underline"
        active={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <span className="underline">U</span>
      </ToolbarButton>
      <ToolbarButton
        title="Strike"
        active={editor.isActive('strike')}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <span className="line-through">S</span>
      </ToolbarButton>
      <div className="w-px h-4 bg-[#e5e7eb] mx-1" />
      <ToolbarButton
        title="Bullet list"
        active={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <span>• List</span>
      </ToolbarButton>
      <ToolbarButton
        title="Ordered list"
        active={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <span>1. List</span>
      </ToolbarButton>
      <ToolbarButton
        title="Link"
        active={editor.isActive('link')}
        onClick={setLink}
      >
        <span>Link</span>
      </ToolbarButton>
      <div className="w-px h-4 bg-[#e5e7eb] mx-1" />
      <ToolbarButton
        title="Dán nội dung từ Word / Google Docs (giữ định dạng)"
        onClick={() => {
          void pasteFromClipboard()
        }}
      >
        <span>📋 Dán</span>
      </ToolbarButton>
      <ToolbarButton
        title="Nhập nội dung từ file .docx (Word)"
        onClick={() => {
          docxInputRef.current?.click()
        }}
      >
        <span>📄 Word</span>
      </ToolbarButton>
      <ToolbarButton
        title="Chèn ảnh từ thư viện media"
        onClick={() => {
          setMediaPickerOpen(true)
        }}
      >
        <span>🖼 Ảnh</span>
      </ToolbarButton>

      <input
        ref={docxInputRef}
        type="file"
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (!file) return
          const html = await convertDocxToHtml(file)
          if (!html) return
          editor.chain().focus().insertContent(cleanWordHtml(html)).run()
        }}
      />

      {mediaPickerOpen && (
        <MediaLibraryPicker
          onClose={() => setMediaPickerOpen(false)}
          onSelect={(url) => {
            editor.chain().focus().setImage({ src: url }).run()
            setMediaPickerOpen(false)
          }}
        />
      )}
    </div>
  )
}

function EditorSurface({
  draftKey,
  value,
  onChange,
  placeholder,
  minHeight,
  disabled,
  onSaved,
}: RichTextEditorProps & { onSaved?: () => void }) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: 'noopener noreferrer nofollow', target: '_blank' },
      }),
      Image.configure({
        allowBase64: false,
        HTMLAttributes: { class: 'rich-text-image' },
      }),
      Placeholder.configure({
        placeholder: placeholder ?? 'Nhập nội dung…',
      }),
    ],
    content: value || '',
    editable: !disabled,
    immediatelyRender: false,
    editorProps: {
      /**
       * Dán từ Word / Google Docs: TipTap mặc định chèn thẳng HTML của
       * clipboard (rất bẩn với mso-* style). Ở đây ta làm sạch trước
       * rồi parse bằng ProseMirror DOMParser.
       */
      handlePaste: (view, event) => {
        const clipboardData = event.clipboardData
        if (!clipboardData) return false

        const html = clipboardData.getData('text/html')
        if (!html) return false

        // Bỏ qua nếu không phải HTML từ Word/Docs (vd chỉ có text)
        const isRich =
          /mso-|Mso\w+|<v:|<o:p|font-family:\s*Times/i.test(html)
        if (!isRich) return false

        const cleaned = cleanWordHtml(html)
        if (!cleaned) return false

        event.preventDefault()

        // Ảnh trong clipboard Word thường là data-URI base64 → upload lên S3.
        // Upload là bất đồng bộ nên ta chèn nội dung SAU khi upload xong.
        const insertPos = view.state.selection.from
        void replaceDataUrisWithUploaded(cleaned).then((finalHtml) => {
          try {
            const container = document.createElement('div')
            container.innerHTML = finalHtml
            const slice = ProseMirrorDOMParser.fromSchema(view.state.schema).parseSlice(
              container as unknown as HTMLElement
            )
            const tr = view.state.tr
            const max = view.state.doc.content.size
            const at = Math.min(insertPos, max)
            tr.insert(at, slice.content)
            view.dispatch(tr)
          } catch {
            /* bỏ qua nếu không parse được */
          }
        })
        return true
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML())
    },
  })

  const draft = useDraft<string>({
    key: draftKey,
    value: editor?.getHTML() ?? value,
    initialValue: value,
    enabled: !disabled,
  })

  return (
    <div className="border rounded" style={{ borderColor: 'rgba(35,31,32,0.1)' }}>
      <Toolbar editor={editor} />
      <div
        className="p-3 prose prose-sm max-w-none focus:outline-none"
        style={{ minHeight: minHeight ?? '160px' }}
      >
        <EditorContent editor={editor} />
      </div>

      {draft.hasDraft && (
        <div
          className="flex items-center justify-between gap-2 text-xs px-3 py-2 border-t bg-[#fff7ed]"
          style={{ borderColor: 'rgba(35,31,32,0.1)', color: semanticColors.text }}
        >
          <span>
            Có bản nháp chưa lưu từ phiên trước. Bấm <strong>Khôi phục</strong> để dùng lại, hoặc <strong>Bỏ</strong> để xoá.
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => draft.restore()}
              className="rounded h-7 text-xs"
            >
              Khôi phục
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => draft.discard()}
              className="rounded h-7 text-xs"
              style={{ color: semanticColors.cta }}
            >
              Bỏ
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Multilang wrapper: two stacked editors with a language label on top.
 * Each locale has its own draftKey.
 */
export function RichTextEditorMultilang({
  fieldKey,
  value,
  onChange,
  placeholder,
  minHeight,
  disabled,
}: Omit<RichTextEditorProps, 'value' | 'onChange' | 'draftKey'> & {
  fieldKey: string
  value: { vi?: string; en?: string } | undefined
  onChange: (next: { vi: string; en: string }) => void
}) {
  const obj: { vi: string; en: string } = {
    vi: value?.vi ?? '',
    en: value?.en ?? '',
  }
  return (
    <div className="space-y-3 border rounded-md p-3" style={{ borderColor: 'rgba(35,31,32,0.1)' }}>
      <div>
        <div className="text-xs mb-1" style={{ color: semanticColors.textMuted }}>
          Tiếng Việt
        </div>
        <EditorSurface
          draftKey={`${fieldKey}:vi`}
          value={obj.vi}
          onChange={(html) => onChange({ ...obj, vi: html })}
          placeholder={placeholder}
          minHeight={minHeight}
          disabled={disabled}
        />
      </div>
      <div>
        <div className="text-xs mb-1" style={{ color: semanticColors.textMuted }}>
          English
        </div>
        <EditorSurface
          draftKey={`${fieldKey}:en`}
          value={obj.en}
          onChange={(html) => onChange({ ...obj, en: html })}
          placeholder={placeholder}
          minHeight={minHeight}
          disabled={disabled}
        />
      </div>
    </div>
  )
}

export function RichTextEditor(props: RichTextEditorProps) {
  return <EditorSurface {...props} />
}