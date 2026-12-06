import { describe, expect, it } from 'vitest'
import {
  buildSmartLinksFromText,
  classifySource,
  computeVaultCounts,
  createPlaygroundNote,
  extractInlineTags,
  extractUrls,
  filterNotes,
  findDuplicateLinkMatches,
  formatBytes,
  formatRelativeTime,
  getSafeExternalUrl,
  getSafeImageSrc,
  inferInitialSmartMeta,
  mergeTags,
  normalizeTag,
  normalizeUrlForDedup
} from '../src/utils/parsers'
import {
  CAPTURE_PRESETS,
  createInitialDemoNotes,
  KNOWN_LINK_ENRICHMENTS
} from '../src/data/demoNotes'

describe('classifySource', () => {
  it('classifies supported research platforms and falls back to Web', () => {
    expect(classifySource('github.com')).toBe('GitHub')
    expect(classifySource('gist.github.com')).toBe('GitHub')
    expect(classifySource('www.threads.net')).toBe('Threads')
    expect(classifySource('threads.com')).toBe('Threads')
    expect(classifySource('x.com')).toBe('X')
    expect(classifySource('twitter.com')).toBe('X')
    expect(classifySource('youtu.be')).toBe('YouTube')
    expect(classifySource('www.youtube.com')).toBe('YouTube')
    expect(classifySource('old.reddit.com')).toBe('Reddit')
    expect(classifySource('redd.it')).toBe('Reddit')
    expect(classifySource('news.ycombinator.com')).toBe('Hacker News')
    expect(classifySource('sqlite.org')).toBe('Web')
  })
})

describe('normalizeUrlForDedup', () => {
  it('strips www prefix, tracking params, trailing slashes, and hash fragments', () => {
    expect(
      normalizeUrlForDedup('https://www.github.com/vercel/ai/?utm_source=threads&ref=share#readme')
    ).toBe('https://github.com/vercel/ai')
    expect(normalizeUrlForDedup('https://github.com/vercel/ai')).toBe(
      'https://github.com/vercel/ai'
    )
    expect(normalizeUrlForDedup('https://www.example.com/')).toBe('https://example.com')
  })

  it('keeps non-tracking query parameters in deterministic sorted order', () => {
    expect(normalizeUrlForDedup('https://example.com/search/?z=2&utm_medium=social&a=1')).toBe(
      'https://example.com/search?a=1&z=2'
    )
  })

  it('returns trimmed input when given a non-URL string', () => {
    expect(normalizeUrlForDedup('  not-a-url  ')).toBe('not-a-url')
  })
})

describe('extractUrls & inferInitialSmartMeta', () => {
  it('extracts GitHub owner/repo, Threads @handle, X @handle, and YouTube videoId locally', () => {
    const text = [
      'Repo (https://github.com/vercel/ai/),',
      'thread https://www.threads.net/@design_notes/post/C9kL2mP8qR.',
      'post https://x.com/rauchg/status/1800000000000000000!',
      'video https://youtu.be/Klip7xR9mQa?t=10'
    ].join(' ')

    const links = extractUrls(text)
    expect(links).toHaveLength(4)

    expect(links[0]).toMatchObject({
      normalizedUrl: 'https://github.com/vercel/ai',
      source: 'GitHub',
      initialMeta: { kind: 'github', ownerRepo: 'vercel/ai', stars: null, language: null }
    })
    expect(links[1]).toMatchObject({
      source: 'Threads',
      initialMeta: { kind: 'social', handle: '@design_notes' }
    })
    expect(links[2]).toMatchObject({
      source: 'X',
      initialMeta: { kind: 'social', handle: '@rauchg' }
    })
    expect(links[3]).toMatchObject({
      source: 'YouTube',
      initialMeta: { kind: 'youtube', videoId: 'Klip7xR9mQa', channel: null }
    })
  })

  it('ignores reserved GitHub paths and unsafe protocols', () => {
    expect(
      inferInitialSmartMeta(new URL('https://github.com/trending/typescript'), 'GitHub')
    ).toEqual({ kind: 'web' })
    expect(inferInitialSmartMeta(new URL('https://x.com/explore'), 'X')).toEqual({
      kind: 'social',
      handle: null
    })

    const safeOnly = extractUrls(
      'https://github.com/vercel/ai javascript:alert(1) file:///C:/Windows/win.ini data:text/html,hi'
    )
    expect(safeOnly).toHaveLength(1)
    expect(safeOnly[0].normalizedUrl).toBe('https://github.com/vercel/ai')
  })
})

describe('tags and URL guards', () => {
  it('extracts valid inline tags while skipping URL fragments and hex colors', () => {
    expect(normalizeTag('#E09132')).toBeNull()
    expect(normalizeTag('#141416')).toBeNull()
    expect(normalizeTag('#AI-Tools')).toBe('ai-tools')

    const tags = extractInlineTags(
      '# Heading\nCheck #AI-Tools (#SQLite) https://example.com/a#intro #E09132 #141416'
    )
    expect(tags).toEqual(['ai-tools', 'sqlite'])
    expect(mergeTags('Note #sqlite', ['#SQLite', 'windows', '#fff'])).toEqual([
      'sqlite',
      'windows'
    ])
  })

  it('validates external URLs and image sources strictly', () => {
    expect(getSafeExternalUrl('https://github.com/ALIFKA-HUB/klipstash')).toBe(
      'https://github.com/ALIFKA-HUB/klipstash'
    )
    expect(getSafeExternalUrl('javascript:alert(1)')).toBeNull()
    expect(getSafeImageSrc('data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E')).not.toBeNull()
    expect(getSafeImageSrc('data:text/html,<script>alert(1)</script>')).toBeNull()
  })
})

describe('playground duplicate guard, enrichment, and filtering', () => {
  const fixedNow = Date.UTC(2026, 11, 6, 12, 0, 0)
  const seedNotes = createInitialDemoNotes(fixedNow)

  it('detects duplicate URLs across tracking parameters and www prefix', () => {
    const dupPreset = CAPTURE_PRESETS.find((preset) => preset.id === 'preset-duplicate')
    expect(dupPreset).toBeDefined()
    const matches = findDuplicateLinkMatches(dupPreset!.body, seedNotes, fixedNow)
    expect(matches).toHaveLength(1)
    expect(matches[0]).toMatchObject({
      noteId: 'seed-github-ai',
      normalizedUrl: 'https://github.com/vercel/ai',
      relativeAge: '2 days ago'
    })
  })

  it('builds enriched smart links for known URLs and local smart cards for arbitrary URLs', () => {
    const known = buildSmartLinksFromText(
      'Check https://github.com/oven-sh/bun',
      KNOWN_LINK_ENRICHMENTS
    )
    expect(known).toHaveLength(1)
    expect(known[0].meta).toEqual({
      kind: 'github',
      ownerRepo: 'oven-sh/bun',
      stars: 78400,
      language: 'Zig'
    })

    const custom = buildSmartLinksFromText(
      'Try https://github.com/sqlite/sqlite and https://www.threads.net/@new_creator/post/123',
      KNOWN_LINK_ENRICHMENTS
    )
    expect(custom).toHaveLength(2)
    expect(custom[0].meta).toEqual({
      kind: 'github',
      ownerRepo: 'sqlite/sqlite',
      stars: null,
      language: null
    })
    expect(custom[1].meta).toEqual({
      kind: 'social',
      handle: '@new_creator'
    })
    expect(custom[1].fetchStatus).toBe('failed')
  })

  it('creates playground notes, counts views, and filters accurately', () => {
    const created = createPlaygroundNote({
      body: 'Testing https://github.com/oven-sh/bun #runtime',
      knownEnrichments: KNOWN_LINK_ENRICHMENTS,
      nowMs: fixedNow
    })
    const allNotes = [created, ...seedNotes]

    expect(computeVaultCounts(allNotes)).toEqual({
      inbox: 4,
      all: 5,
      done: 1,
      pinned: 1
    })

    const inboxNotes = filterNotes(allNotes, {
      view: 'inbox',
      query: '',
      source: null,
      tag: null
    })
    expect(inboxNotes[0].id).toBe('seed-github-ai')
    expect(inboxNotes[1].id).toBe(created.id)

    const threadsOnly = filterNotes(allNotes, {
      view: 'all',
      query: '@design_notes',
      source: 'Threads',
      tag: null
    })
    expect(threadsOnly.map((n) => n.id)).toEqual(['seed-threads-design'])
  })

  it('formats relative timestamps and byte sizes cleanly', () => {
    expect(formatRelativeTime(fixedNow - 15_000, fixedNow)).toBe('just now')
    expect(formatRelativeTime(fixedNow - 12 * 60_000, fixedNow)).toBe('12m ago')
    expect(formatRelativeTime(fixedNow - 3 * 3_600_000, fixedNow)).toBe('3h ago')
    expect(formatRelativeTime(fixedNow - 86_400_000, fixedNow)).toBe('1 day ago')
    expect(formatBytes(840)).toBe('840 B')
    expect(formatBytes(42_600)).toBe('42 KB')
    expect(formatBytes(2_500_000)).toBe('2.4 MB')
  })
})
