'use client'

/**
 * convertDocxToHtml — chuyển file .docx (Microsoft Word) sang HTML.
 *
 * Dùng `mammoth` (chạy trong browser) để đọc `word/document.xml`.
 * Ảnh trong docx được mammoth nhúng thành data-URI base64 — ta sẽ upload
 * lên S3 ở bước sau (xem `replaceDataUrisWithUploaded`).
 */
import mammoth from 'mammoth/mammoth.browser'

export async function convertDocxToHtml(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.convertToHtml(
      { arrayBuffer },
      {
        styleMap: [
          "p[style-name='Title'] => h1:fresh",
          "p[style-name='Heading 1'] => h2:fresh",
          "p[style-name='Heading 2'] => h3:fresh",
          "p[style-name='Heading 3'] => h4:fresh",
          "p[style-name='Heading 4'] => h5:fresh",
          "p[style-name='Heading 5'] => h6:fresh",
          "p[style-name='Title'] => h1:fresh",
        ],
      }
    )
    return result.value || ''
  } catch (err) {
    console.error('[docx] convert failed:', err)
    return ''
  }
}
