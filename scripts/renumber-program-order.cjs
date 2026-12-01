/**
 * Renumber `order` của DEFAULT_PROGRAMS cho liên tục (0..N-1) sau khi
 * gộp 3 record chương trình thành 1.
 */
const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '..', 'lib', 'default-programs.ts')
let src = fs.readFileSync(FILE, 'utf8')

let counter = 0
const updated = src.replace(/^(\s*)order: \d+,$/gm, (m, indent) => {
  return `${indent}order: ${counter++},`
})

fs.writeFileSync(FILE, updated, 'utf8')
console.log(`✓ Đã renumber ${counter} chương trình (0..${counter - 1})`)
