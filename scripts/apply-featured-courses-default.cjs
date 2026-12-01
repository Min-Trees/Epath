/**
 * Thay khối `courses` trong lib/featured-courses-data.ts bằng danh sách mới
 * lấy từ scripts/data/hero-featured-update.json.
 */
const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '..', 'lib', 'featured-courses-data.ts')
const DATA = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'hero-featured-update.json'), 'utf8')
)

const src = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n')

const startMarker = '  courses: ['
const startIdx = src.indexOf(startMarker)
if (startIdx === -1) {
  console.error('Không tìm thấy courses: [')
  process.exit(1)
}

const endMarker = '\n  ],\n}\n'
const endIdx = src.lastIndexOf(endMarker)
if (endIdx === -1 || endIdx < startIdx) {
  console.error('Không tìm thấy điểm kết thúc mảng courses')
  process.exit(1)
}

const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"

/** Mảng string nhiều phần tử, mỗi phần tử trên 1 dòng, indent chuẩn. */
const arr = (list, indent) => {
  if (list.length === 0) return '[]'
  const pad = ' '.repeat(indent)
  return '[\n' + list.map((x) => pad + '  ' + q(x)).join(',\n') + ',\n' + pad + ']'
}

const courses = DATA.featuredCourses.courses
  .map((c) => {
    return `    {
      id: ${q(c.id)},
      title: {
        vi: ${q(c.title.vi)},
        en: ${q(c.title.en)},
      },
      levelBadge: {
        vi: ${q(c.levelBadge.vi)},
        en: ${q(c.levelBadge.en)},
      },
      badges: [${c.badges.map((b) => q(b)).join(', ')}],
      desc: {
        vi: ${q(c.desc.vi)},
        en: ${q(c.desc.en)},
      },
      points: {
        vi: ${arr(c.points.vi, 8)},
        en: ${arr(c.points.en, 8)},
      },
      image: ${q(c.image)},
      link: ${q(c.link)},
      accentColor: ${q(c.accentColor)},
      badgeColor: ${q(c.badgeColor)},
    },`
  })
  .join('\n')

const before = src.slice(0, startIdx)
const after = src.slice(endIdx).replace(endMarker, '\n}\n')

fs.writeFileSync(FILE, before + `  courses: [\n${courses}\n  ],` + after, 'utf8')
console.log(`✓ Đã thay ${DATA.featuredCourses.courses.length} khóa học trong lib/featured-courses-data.ts`)
