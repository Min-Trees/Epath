/**
 * Gộp 3 record chương trình "Tiếng Anh Bứt Phá" (Mầm non, Tiểu học, THCS)
 * thành 1 record duy nhất trong lib/default-programs.ts.
 *
 * Nội dung hợp nhất lấy từ scripts/data/breakthrough-merged.json.
 */
const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '..', 'lib', 'default-programs.ts')
const DATA = path.join(__dirname, 'data', 'breakthrough-merged.json')

const src = fs.readFileSync(FILE, 'utf8')
const data = JSON.parse(fs.readFileSync(DATA, 'utf8'))

const START_MARKER = "    id: 'default-program-speedup-kindy',"
const END_MARKER = "    id: 'default-program-science-foundation-kindy',"

const startIdx = src.indexOf(START_MARKER)
const endIdx = src.indexOf(END_MARKER)

if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
  console.error('Không tìm thấy vùng cần gộp.')
  process.exit(1)
}

// Giữ nguyên phần trước record đầu tiên và phần sau record cuối cùng.
const before = src.slice(0, startIdx)
const after = src.slice(endIdx)

// escape ' cho string TS
const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"

const merged = `    id: 'default-program-breakthrough-english',
    slug: 'tieng-anh-but-pha',
    level: 'breakthrough-english',
    title: {
      vi: ${q(data.title.vi)},
      en: ${q(data.title.en)},
    },
    shortDescription: {
      vi: ${q(data.shortDescription.vi)},
      en: ${q(data.shortDescription.en)},
    },
    content: {
      vi: ${q(data.content.vi)},
      en: ${q(data.content.en)},
    },
    ageRange: '3 – 16 tuổi',
    objectives: [],
    highlights: [],
    imageUrl: '/images/programs/program-breakthrough-english-kindy.png',
    ctaLabel: undefined,
    ctaUrl: '/admissions?program=kindergarten',
    order: 0,
    isActive: true,
    status: 'PUBLISHED',
    rejectionReason: '',
    scheduledAt: '',
    publishedAt: '',
    createdByUid: '',
    createdByEmail: '',
    createdByName: '',
    lastReviewerUid: '',
    lastReviewerEmail: '',
    lastReviewerName: '',
    submittedAt: '',
    reviewedAt: '',
  },
  {
`

fs.writeFileSync(FILE, before + merged + after, 'utf8')
console.log('✓ Đã gộp 3 record thành 1 trong lib/default-programs.ts')
