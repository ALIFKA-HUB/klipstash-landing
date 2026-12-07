import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = resolve(process.cwd())

describe('Landing SEO and social card metadata', () => {
  it('declares Open Graph, Twitter Card, and theme-color metadata in index.html', () => {
    const html = readFileSync(resolve(ROOT, 'index.html'), 'utf8')
    expect(html).toContain('property="og:title"')
    expect(html).toContain('property="og:description"')
    expect(html).toContain('property="og:type"')
    expect(html).toContain('property="og:image"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="theme-color" content="#141416"')
    expect(html).not.toMatch(/[\u2013\u2014]/)
  })

  it('ships robots.txt, favicon.svg, and 1080p poster image under public/', () => {
    expect(existsSync(resolve(ROOT, 'public/robots.txt'))).toBe(true)
    expect(existsSync(resolve(ROOT, 'public/favicon.svg'))).toBe(true)
    expect(existsSync(resolve(ROOT, 'public/media/klipstash-poster.png'))).toBe(true)
  })
})
