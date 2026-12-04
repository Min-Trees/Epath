/**
 * cleanWordHtml — chuẩn hoá HTML copy/paste từ Microsoft Word.
 *
 * Word nhúng rất nhiều rác vào clipboard HTML:
 *   - style inline dạng `mso-*` (font, spacing, list, padding…)
 *   - class `MsoNormal`, `MsoListParagraph`, `MsoTitle`…
 *   - VML / Office namespaces (`<v:shape>`, `<o:p>`, `<w:…>`)
 *   - conditional comments `<!--[if …]>`
 *   - `<span>` rỗng chỉ chứa `&nbsp;`
 *
 * Hàm này loại bỏ toàn bộ rác đó, giữ lại:
 *   - định dạng chữ: bold / italic / underline / strike / super / sub
 *   - tiêu đề (H1–H6), danh sách (ul/ol/li), bảng (table)
 *   - liên kết (a href)
 *   - ảnh (img src/width/height/alt)
 *   - màu chữ / highlight đơn giản
 *
 * Đây là hàm thuần (chạy được cả client lẫn server).
 */

/** Các style mso-* cần bỏ nhưng GIỮ lại style không mso. */
const MSO_STYLE_RE = /(?:^|;)\s*mso-[^;:]+:[^;]*/gi

/** class Mso* — dùng cho style/class attributes. */
const MSO_CLASS_RE = /\b(?:Mso\w*|mso\w*)\b/g

export interface CleanWordHtmlOptions {
  /** Giữ lại thẻ <img> (mặc định true). */
  keepImages?: boolean
}

function stripComments(html: string): string {
  return html
    .replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
}

function removeOfficeNamespaces(html: string): string {
  return html
    .replace(/<\/?(?:v|o|w|st1|m|xml|mc):[a-zA-Z0-9]+[^>]*>/g, '')
    .replace(/\s+xmlns(:[a-zA-Z0-9]+)?="[^"]*"/g, '')
    .replace(/\s+o:[a-zA-Z-]+="[^"]*"/g, '')
    .replace(/\s+v:[a-zA-Z-]+="[^"]*"/g, '')
}

function cleanStyles(style: string | undefined | null): string {
  if (!style) return ''
  return style
    .replace(MSO_STYLE_RE, '')
    .replace(/;\s*;/g, ';')
    .replace(/^;+|;+$/g, '')
    .trim()
}

function cleanClass(className: string | undefined | null): string {
  if (!className) return ''
  return className.replace(MSO_CLASS_RE, '').replace(/\s+/g, ' ').trim()
}

/** Đọc style inline → map sang tag semantic tương ứng. */
function detectStyleTag(
  style: string,
  tag: string,
  hasStrong: boolean,
  hasEm: boolean,
  hasU: boolean,
  fontSizePt: number | undefined
): string {
  const lower = style.toLowerCase()
  const textDecoration = /text-decoration\s*:\s*([^;"]+)/i.exec(lower)?.[1] ?? ''
  const fontWeight = /font-weight\s*:\s*([^;"]+)/i.exec(lower)?.[1] ?? ''
  const verticalAlign = /vertical-align\s*:\s*([^;"]+)/i.exec(lower)?.[1] ?? ''

  if (fontWeight === 'bold' || fontWeight === '700' || hasStrong) return 'strong'
  if (hasEm && !hasStrong) return 'em'
  if (hasU && !hasStrong && !hasEm) return 'u'
  if (textDecoration.includes('line-through')) return 's'
  if (verticalAlign === 'super') return 'sup'
  if (verticalAlign === 'sub') return 'sub'

  // Word dùng font-size để biểu diễn tiêu đề: 18pt→h1, 14pt→h2, 12pt→h3
  if (fontSizePt) {
    if (fontSizePt >= 18) return 'h1'
    if (fontSizePt >= 14) return 'h2'
    if (fontSizePt >= 12) return 'h3'
  }

  return tag
}

function extractFontSizePt(style: string): number | undefined {
  const m = /font-size\s*:\s*([\d.]+)\s*pt/i.exec(style)
  return m ? Number(m[1]) : undefined
}

/**
 * Chuyển HTML từ Word về HTML sạch cho TipTap.
 */
export function cleanWordHtml(html: string, options: CleanWordHtmlOptions = {}): string {
  const { keepImages = true } = options

  if (!html) return ''

  let out = html

  out = stripComments(out)
  out = removeOfficeNamespaces(out)

  out = out.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')

  // Bỏ các thẻ rỗng chỉ chứa &nbsp; của Word
  out = out.replace(
    /<(p|span|div)\b[^>]*>(?:\s|&nbsp;|<o:p[^>]*>|<\/o:p>)*<\/\1>/gi,
    ''
  )

  // --- Chuẩn hoá từng thẻ ---
  out = out.replace(
    /<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>([\s\S]*?)<\/\1>/g,
    (match, rawTag: string, rawAttrs: string, inner: string) => {
      const tag = rawTag.toLowerCase()

      if (!keepImages && tag === 'img') return ''

      const styleMatch = /style\s*=\s*"([^"]*)"/i.exec(rawAttrs)
      const classMatch = /class\s*=\s*"([^"]*)"/i.exec(rawAttrs)
      const style = cleanStyles(styleMatch?.[1])
      const className = cleanClass(classMatch?.[1])
      const fontSizePt = extractFontSizePt(styleMatch?.[1] ?? '')

      const fontColor =
        tag === 'font' ? /color\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1] : undefined

      const hasStrong = /<strong\b/i.test(inner)
      const hasEm = /<em\b/i.test(inner)
      const hasU = /<u\b/i.test(inner)

      let newTag = tag
      if (['p', 'div', 'span', 'font', 'b', 'i', 'u', 'strong', 'em'].includes(tag)) {
        newTag = detectStyleTag(style, tag, hasStrong, hasEm, hasU, fontSizePt)
      }
      if (tag === 'b') newTag = 'strong'
      if (tag === 'i') newTag = 'em'

      // --- Thuộc tính đầu ra ---
      const attrs: string[] = []

      if (tag === 'a') {
        const href = /href\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (href && !/^\s*javascript:/i.test(href)) {
          attrs.push(`href="${href.replace(/"/g, '&quot;')}"`)
        }
        const aTitle = /title\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (aTitle) attrs.push(`title="${aTitle.replace(/"/g, '&quot;')}"`)
      }

      if (tag === 'img') {
        const src = /src\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (src) attrs.push(`src="${src.replace(/"/g, '&quot;')}"`)
        const alt = /alt\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (alt) attrs.push(`alt="${alt.replace(/"/g, '&quot;')}"`)
        const width = /width\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (width && /^\d+$/.test(width)) attrs.push(`width="${width}"`)
        const height = /height\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (height && /^\d+$/.test(height)) attrs.push(`height="${height}"`)
      }

      if (tag === 'td' || tag === 'th') {
        const colspan = /colspan\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (colspan && /^\d+$/.test(colspan)) attrs.push(`colspan="${colspan}"`)
        const rowspan = /rowspan\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (rowspan && /^\d+$/.test(rowspan)) attrs.push(`rowspan="${rowspan}"`)
        const cellBg = /background(?:-color)?\s*=\s*"([^"]*)"/i.exec(rawAttrs)?.[1]
        if (cellBg && cellBg.toLowerCase() !== 'transparent') {
          attrs.push(`style="background-color:${cellBg}"`)
        }
      }

      // Style còn lại (đã loại mso-*) + màu từ <font color>
      const residualStyle = [style, fontColor ? `color:${fontColor}` : '']
        .filter(Boolean)
        .join(';')
        .trim()
      if (residualStyle) {
        attrs.push(`style="${residualStyle.replace(/"/g, '&quot;')}"`)
      }

      if (className) attrs.push(`class="${className}"`)

      const attrStr = attrs.length ? ` ${attrs.join(' ')}` : ''

      const isVoid = ['img', 'br', 'hr'].includes(newTag)
      if (!isVoid && !inner.trim()) return ''

      return `<${newTag}${attrStr}>${inner}</${newTag}>`
    }
  )

  // Thẻ rỗng còn sót lại
  out = out.replace(/<(span|font|b|i|u)\b[^>]*>\s*<\/\1>/gi, '')

  // Dọn class/style còn sót mso-*
  out = out.replace(/\sclass\s*=\s*"([^"]*)"/gi, (_m, cls: string) => {
    const cleaned = cleanClass(cls)
    return cleaned ? ` class="${cleaned}"` : ''
  })
  out = out.replace(/\sstyle\s*=\s*"([^"]*)"/gi, (_m, st: string) => {
    const cleaned = cleanStyles(st)
    return cleaned ? ` style="${cleaned}"` : ''
  })

  out = out.replace(/[ \t]+\n/g, '\n')
  out = out.replace(/\n{3,}/g, '\n\n')
  out = out.replace(/&#8203;|&zeroWidthSpace;/g, '')

  return out.trim()
}

/**
 * Trích xuất ảnh (base64 data-URI) ra khỏi HTML.
 * Dùng sau khi dán từ Word: ảnh trong clipboard Word thường là data-URI.
 */
export function extractDataImages(html: string): { html: string; images: string[] } {
  const images: string[] = []
  const replaced = html.replace(/src\s*=\s*"(data:image\/[^"]+)"/gi, (_m, src: string) => {
    images.push(src)
    return 'src=""'
  })
  return { html: replaced, images }
}
