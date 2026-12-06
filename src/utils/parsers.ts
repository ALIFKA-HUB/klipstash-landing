import type {
  DemoNote,
  DuplicateLinkMatch,
  KnownLinkEnrichment,
  LinkSmartMeta,
  LinkSource,
  NoteAttachment,
  NoteLink,
  PlaygroundFilter,
  VaultCounts
} from '../types'

export interface ExtractedUrl {
  url: string
  normalizedUrl: string
  domain: string
  source: LinkSource
  initialMeta: LinkSmartMeta
}

const URL_REGEX = /https?:\/\/[^\s<>"'`]+/gi
const TRAILING_PUNCTUATION_REGEX = /[),.;:!?\]}]+$/
const INLINE_TAG_REGEX = /(?:^|[\s(])#([a-zA-Z][a-zA-Z0-9_-]{0,31})\b/g
const HEX_COLOR_REGEX = /^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const TAG_BODY_REGEX = /^[a-z][a-z0-9_-]{0,31}$/
const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{6,20}$/

const TRACKING_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'igshid',
  'xmt',
  'ref',
  's',
  't'
])

const GITHUB_RESERVED_ROOTS = new Set([
  'trending',
  'explore',
  'topics',
  'settings',
  'notifications',
  'marketplace',
  'orgs',
  'search',
  'sponsors',
  'features',
  'pricing'
])

const X_RESERVED_ROOTS = new Set(['home', 'explore', 'search', 'i', 'intent', 'hashtag'])

const SOURCE_RULES: ReadonlyArray<{
  source: LinkSource
  domains: readonly string[]
  allowSubdomains: boolean
}> = [
  { source: 'GitHub', domains: ['github.com'], allowSubdomains: true },
  { source: 'Threads', domains: ['threads.net', 'threads.com'], allowSubdomains: true },
  { source: 'X', domains: ['x.com', 'twitter.com'], allowSubdomains: true },
  { source: 'YouTube', domains: ['youtube.com'], allowSubdomains: true },
  { source: 'YouTube', domains: ['youtu.be'], allowSubdomains: false },
  { source: 'Reddit', domains: ['reddit.com'], allowSubdomains: true },
  { source: 'Reddit', domains: ['redd.it'], allowSubdomains: false },
  { source: 'Hacker News', domains: ['news.ycombinator.com'], allowSubdomains: false }
]

const SAFE_DATA_IMAGE_PREFIXES = [
  'data:image/svg+xml;',
  'data:image/png;base64,',
  'data:image/webp;base64,',
  'data:image/jpeg;base64,'
] as const

function stripWwwPrefix(hostname: string): string {
  return hostname.trim().toLowerCase().replace(/^www\./, '')
}

/** Validates an external URL against http/https protocols only. */
export function getSafeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString()
    }
    return null
  } catch {
    return null
  }
}

/** Validates an image src allowing http/https or safe inline image data URIs. */
export function getSafeImageSrc(rawSrc: string | null | undefined): string | null {
  if (!rawSrc) return null
  const trimmed = rawSrc.trim()
  for (const prefix of SAFE_DATA_IMAGE_PREFIXES) {
    if (trimmed.startsWith(prefix)) {
      return trimmed
    }
  }
  return getSafeExternalUrl(trimmed)
}

/** Classifies a URL hostname into one of the supported KlipStash link sources. */
export function classifySource(hostname: string): LinkSource {
  const host = stripWwwPrefix(hostname)
  for (const rule of SOURCE_RULES) {
    for (const domain of rule.domains) {
      if (host === domain || (rule.allowSubdomains && host.endsWith(`.${domain}`))) {
        return rule.source
      }
    }
  }
  return 'Web'
}

/**
 * Normalizes a URL for deduplication by stripping `www.`, tracking parameters,
 * trailing slashes, and fragments, while sorting remaining query parameters.
 */
export function normalizeUrlForDedup(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl)
    const host = stripWwwPrefix(parsed.hostname)
    const keptParams: [string, string][] = []
    parsed.searchParams.forEach((value, key) => {
      if (!TRACKING_PARAMS.has(key.toLowerCase())) {
        keptParams.push([key, value])
      }
    })
    keptParams.sort(([a], [b]) => a.localeCompare(b))
    const query = keptParams.length > 0 ? `?${new URLSearchParams(keptParams).toString()}` : ''
    const pathname = parsed.pathname.replace(/\/+$/, '') || ''
    return `${parsed.protocol}//${host}${pathname}${query}`
  } catch {
    return rawUrl.trim()
  }
}

/** Infers initial platform-specific smart metadata from a parsed URL without network calls. */
export function inferInitialSmartMeta(parsed: URL, source: LinkSource): LinkSmartMeta {
  const segments = parsed.pathname.split('/').filter(Boolean)
  const host = stripWwwPrefix(parsed.hostname)

  if (source === 'GitHub') {
    if (
      host === 'github.com' &&
      segments.length >= 2 &&
      !GITHUB_RESERVED_ROOTS.has(segments[0].toLowerCase())
    ) {
      const ownerRepo = `${segments[0]}/${segments[1].replace(/\.git$/, '')}`
      return { kind: 'github', ownerRepo, stars: null, language: null }
    }
    return { kind: 'web' }
  }

  if (source === 'Threads') {
    const first = segments[0]
    const handle = first?.startsWith('@') ? first : first ? `@${first}` : null
    return { kind: 'social', handle }
  }

  if (source === 'X') {
    const first = segments[0]
    const handle =
      first && !X_RESERVED_ROOTS.has(first.toLowerCase()) ? `@${first.replace(/^@/, '')}` : null
    return { kind: 'social', handle }
  }

  if (source === 'YouTube') {
    let videoId: string | null = null
    if (host === 'youtu.be' && segments[0]) {
      videoId = segments[0]
    } else if (parsed.searchParams.get('v')) {
      videoId = parsed.searchParams.get('v')
    } else if ((segments[0] === 'shorts' || segments[0] === 'embed') && segments[1]) {
      videoId = segments[1]
    }
    if (videoId && YOUTUBE_ID_REGEX.test(videoId)) {
      return { kind: 'youtube', videoId, channel: null }
    }
    return { kind: 'web' }
  }

  return { kind: 'web' }
}

/** Extracts unique HTTP/HTTPS URLs from note text with normalized dedup keys and smart metadata. */
export function extractUrls(text: string): ExtractedUrl[] {
  const matches = text.match(URL_REGEX) ?? []
  const seenNormalized = new Set<string>()
  const results: ExtractedUrl[] = []

  for (const rawMatch of matches) {
    const cleaned = rawMatch.replace(TRAILING_PUNCTUATION_REGEX, '')
    let parsed: URL
    try {
      parsed = new URL(cleaned)
    } catch {
      continue
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') continue
    const normalizedUrl = normalizeUrlForDedup(cleaned)
    if (seenNormalized.has(normalizedUrl)) continue
    seenNormalized.add(normalizedUrl)

    const domain = stripWwwPrefix(parsed.hostname)
    const source = classifySource(parsed.hostname)
    results.push({
      url: cleaned,
      normalizedUrl,
      domain,
      source,
      initialMeta: inferInitialSmartMeta(parsed, source)
    })
  }

  return results
}

/** Normalizes a tag string by stripping leading `#` and lowercasing, rejecting hex colors and invalid tokens. */
export function normalizeTag(raw: string): string | null {
  const cleaned = raw.trim().replace(/^#+/, '').toLowerCase()
  if (!TAG_BODY_REGEX.test(cleaned)) return null
  if (HEX_COLOR_REGEX.test(cleaned)) return null
  return cleaned
}

/** Extracts normalized, deduplicated inline `#tags` from note text while ignoring URLs and hex colors. */
export function extractInlineTags(text: string): string[] {
  const withoutUrls = text.replace(URL_REGEX, ' ')
  const found = new Set<string>()
  let match: RegExpExecArray | null
  INLINE_TAG_REGEX.lastIndex = 0
  while ((match = INLINE_TAG_REGEX.exec(withoutUrls)) !== null) {
    const normalized = normalizeTag(match[1])
    if (normalized) found.add(normalized)
  }
  return Array.from(found)
}

/** Merges inline hashtags extracted from a note body with explicit extra tags, preserving unique normalized tags. */
export function mergeTags(body: string, extraTags: readonly string[] = []): string[] {
  const merged = new Set<string>(extractInlineTags(body))
  for (const raw of extraTags) {
    const normalized = normalizeTag(raw)
    if (normalized) merged.add(normalized)
  }
  return Array.from(merged)
}

/** Formats a relative timestamp label for Vault cards and Duplicate Guard banners. */
export function formatRelativeTime(timestampMs: number, nowMs: number = Date.now()): string {
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000))
  if (diffSec < 60) return 'just now'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHours = Math.floor(diffMin / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays === 1) return '1 day ago'
  return `${diffDays} days ago`
}

/** Formats byte counts into compact human-readable file size chips. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${Math.round(kb)} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}

function buildSnippet(body: string): string {
  const compact = body.replace(/\s+/g, ' ').trim()
  if (compact.length <= 78) return compact
  return `${compact.slice(0, 75)}...`
}

/**
 * Checks URLs in a draft text against existing playground notes by normalizedUrl.
 * Returns one duplicate match per already-saved normalized URL.
 */
export function findDuplicateLinkMatches(
  draftText: string,
  existingNotes: readonly DemoNote[],
  nowMs: number = Date.now()
): DuplicateLinkMatch[] {
  const extracted = extractUrls(draftText)
  if (extracted.length === 0 || existingNotes.length === 0) return []

  const indexByNormalized = new Map<string, DemoNote>()
  for (const note of existingNotes) {
    for (const link of note.links) {
      if (!indexByNormalized.has(link.normalizedUrl)) {
        indexByNormalized.set(link.normalizedUrl, note)
      }
    }
  }

  const matches: DuplicateLinkMatch[] = []
  for (const item of extracted) {
    const existing = indexByNormalized.get(item.normalizedUrl)
    if (!existing) continue
    matches.push({
      url: item.url,
      normalizedUrl: item.normalizedUrl,
      noteId: existing.id,
      createdAt: existing.createdAt,
      snippet: buildSnippet(existing.body),
      relativeAge: formatRelativeTime(existing.createdAt, nowMs)
    })
  }
  return matches
}

function mergeSmartMeta(
  initial: LinkSmartMeta,
  override?: Partial<LinkSmartMeta>
): LinkSmartMeta {
  if (!override) return initial
  if (initial.kind === 'github' && (!override.kind || override.kind === 'github')) {
    const gh = override as Partial<Extract<LinkSmartMeta, { kind: 'github' }>>
    return {
      kind: 'github',
      ownerRepo: gh.ownerRepo ?? initial.ownerRepo,
      stars: gh.stars !== undefined ? gh.stars : initial.stars,
      language: gh.language !== undefined ? gh.language : initial.language
    }
  }
  if (initial.kind === 'social' && (!override.kind || override.kind === 'social')) {
    const social = override as Partial<Extract<LinkSmartMeta, { kind: 'social' }>>
    return {
      kind: 'social',
      handle: social.handle !== undefined ? social.handle : initial.handle
    }
  }
  if (initial.kind === 'youtube' && (!override.kind || override.kind === 'youtube')) {
    const yt = override as Partial<Extract<LinkSmartMeta, { kind: 'youtube' }>>
    return {
      kind: 'youtube',
      videoId: yt.videoId ?? initial.videoId,
      channel: yt.channel !== undefined ? yt.channel : initial.channel
    }
  }
  return initial
}

/** Builds structured Smart Link cards from raw text using local URL parsing + optional enrichment catalog. */
export function buildSmartLinksFromText(
  text: string,
  knownEnrichments?: ReadonlyMap<string, KnownLinkEnrichment>,
  idPrefix: string = 'link'
): NoteLink[] {
  const extracted = extractUrls(text)
  return extracted.map((item, idx) => {
    const enriched = knownEnrichments?.get(item.normalizedUrl)
    const meta = mergeSmartMeta(item.initialMeta, enriched?.meta)
    const defaultTitle =
      meta.kind === 'github'
        ? meta.ownerRepo
        : meta.kind === 'social'
          ? null
          : meta.kind === 'youtube'
            ? `YouTube Video (${meta.videoId})`
            : item.domain

    return {
      id: `${idPrefix}-${idx + 1}`,
      url: item.url,
      normalizedUrl: item.normalizedUrl,
      domain: item.domain,
      source: item.source,
      title: enriched?.title !== undefined ? enriched.title : defaultTitle,
      description: enriched?.description ?? null,
      imageUrl: enriched?.imageUrl ?? null,
      meta,
      fetchStatus: enriched?.fetchStatus ?? (meta.kind === 'social' ? 'failed' : 'ok')
    }
  })
}

export interface CreatePlaygroundNoteOptions {
  body: string
  extraTags?: readonly string[]
  attachments?: readonly NoteAttachment[]
  knownEnrichments?: ReadonlyMap<string, KnownLinkEnrichment>
  nowMs?: number
  id?: string
}

/** Creates a complete DemoNote record for the in-browser Playground Vault. */
export function createPlaygroundNote(options: CreatePlaygroundNoteOptions): DemoNote {
  const now = options.nowMs ?? Date.now()
  const trimmedBody = options.body.trim()
  const noteId = options.id ?? `note-${now}-${Math.random().toString(36).slice(2, 7)}`
  return {
    id: noteId,
    body: trimmedBody,
    status: 'inbox',
    pinned: false,
    tags: mergeTags(trimmedBody, options.extraTags),
    links: buildSmartLinksFromText(trimmedBody, options.knownEnrichments, `${noteId}-l`),
    attachments: options.attachments ? [...options.attachments] : [],
    createdAt: now,
    updatedAt: now
  }
}

/** Computes Inbox, All, Done, and Pinned note counts in a single pass. */
export function computeVaultCounts(notes: readonly DemoNote[]): VaultCounts {
  let inbox = 0
  let done = 0
  let pinned = 0
  for (const note of notes) {
    if (note.status === 'inbox') inbox += 1
    else done += 1
    if (note.pinned) pinned += 1
  }
  return { inbox, all: notes.length, done, pinned }
}

/** Filters and sorts playground notes by view, source, tag, and full-text query. */
export function filterNotes(
  notes: readonly DemoNote[],
  filter: PlaygroundFilter
): DemoNote[] {
  const needle = filter.query.trim().toLowerCase()
  const matched: DemoNote[] = []

  for (const note of notes) {
    if (filter.view === 'inbox' && note.status !== 'inbox') continue
    if (filter.view === 'done' && note.status !== 'done') continue
    if (filter.view === 'pinned' && !note.pinned) continue

    if (filter.source && !note.links.some((link) => link.source === filter.source)) {
      continue
    }

    if (filter.tag && !note.tags.includes(filter.tag)) {
      continue
    }

    if (needle.length > 0) {
      const inBody = note.body.toLowerCase().includes(needle)
      const inTags = note.tags.some((t) => t.toLowerCase().includes(needle))
      const inLinks = note.links.some((link) => {
        if (link.domain.toLowerCase().includes(needle)) return true
        if (link.source.toLowerCase().includes(needle)) return true
        if (link.title?.toLowerCase().includes(needle)) return true
        if (link.description?.toLowerCase().includes(needle)) return true
        if (link.meta.kind === 'github' && link.meta.ownerRepo.toLowerCase().includes(needle)) {
          return true
        }
        if (
          link.meta.kind === 'social' &&
          link.meta.handle?.toLowerCase().includes(needle)
        ) {
          return true
        }
        if (
          link.meta.kind === 'youtube' &&
          link.meta.channel?.toLowerCase().includes(needle)
        ) {
          return true
        }
        return false
      })
      const inAttachments = note.attachments.some((att) =>
        att.originalName.toLowerCase().includes(needle)
      )
      if (!inBody && !inTags && !inLinks && !inAttachments) continue
    }

    matched.push(note)
  }

  return matched.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
    return b.createdAt - a.createdAt
  })
}
