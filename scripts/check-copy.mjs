import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'

const ROOT = process.cwd()
const TARGETS = ['index.html', 'README.md', 'docs/UI.md', 'src']
const ALLOWED_EXT = new Set(['.ts', '.tsx', '.css', '.html', '.md'])
const BANNED_DASH = /[\u2013\u2014]/

function collectFiles(targetPath) {
  const full = resolve(ROOT, targetPath)
  const stat = statSync(full)
  if (stat.isFile()) return [full]
  const out = []
  for (const entry of readdirSync(full)) {
    const next = join(full, entry)
    const nextStat = statSync(next)
    if (nextStat.isDirectory()) out.push(...collectFiles(next))
    else if (ALLOWED_EXT.has(extname(entry))) out.push(next)
  }
  return out
}

const failures = []
for (const target of TARGETS) {
  for (const file of collectFiles(target)) {
    const content = readFileSync(file, 'utf8')
    if (BANNED_DASH.test(content)) {
      failures.push(`Em/en-dash detected in ${file}`)
    }
  }
}

if (failures.length > 0) {
  for (const msg of failures) console.error(msg)
  process.exit(1)
}
console.log('Copy hygiene check passed: 0 em/en-dashes found.')
