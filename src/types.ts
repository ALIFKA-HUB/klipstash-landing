export type LinkSource =
  | 'GitHub'
  | 'Threads'
  | 'X'
  | 'YouTube'
  | 'Reddit'
  | 'Hacker News'
  | 'Web'

export type LinkFetchStatus = 'pending' | 'ok' | 'failed'
export type AttachmentKind = 'image' | 'file'
export type NoteStatus = 'inbox' | 'done'
export type VaultView = 'inbox' | 'all' | 'done' | 'pinned'
export type Theme = 'dark' | 'light'

export type LinkSmartMeta =
  | {
      kind: 'github'
      ownerRepo: string
      stars: number | null
      language: string | null
    }
  | {
      kind: 'social'
      handle: string | null
    }
  | {
      kind: 'youtube'
      videoId: string
      channel: string | null
    }
  | {
      kind: 'web'
    }

export interface NoteLink {
  id: string
  url: string
  normalizedUrl: string
  domain: string
  source: LinkSource
  title: string | null
  description: string | null
  imageUrl: string | null
  meta: LinkSmartMeta
  fetchStatus: LinkFetchStatus
}

export interface NoteAttachment {
  id: string
  kind: AttachmentKind
  originalName: string
  previewUrl: string | null
  mimeType: string
  sizeBytes: number
  width: number | null
  height: number | null
}

export interface DemoNote {
  id: string
  body: string
  status: NoteStatus
  pinned: boolean
  tags: string[]
  links: NoteLink[]
  attachments: NoteAttachment[]
  createdAt: number
  updatedAt: number
}

export interface DuplicateLinkMatch {
  url: string
  normalizedUrl: string
  noteId: string
  createdAt: number
  snippet: string
  relativeAge: string
}

export interface KnownLinkEnrichment {
  title: string | null
  description: string | null
  imageUrl?: string | null
  meta?: Partial<LinkSmartMeta>
  fetchStatus?: LinkFetchStatus
}

export interface CapturePreset {
  id: string
  label: string
  source: LinkSource
  hint: string
  body: string
  attachment?: NoteAttachment
}

export interface PlaygroundFilter {
  view: VaultView
  query: string
  source: LinkSource | null
  tag: string | null
}

export interface VaultCounts {
  inbox: number
  all: number
  done: number
  pinned: number
}

export const EXTERNAL_URLS = {
  releases: 'https://github.com/ALIFKA-HUB/klipstash/releases/latest',
  repo: 'https://github.com/ALIFKA-HUB/klipstash'
} as const

export const Z_INDEX = {
  backdrop: 0,
  content: 10,
  stickyNav: 30,
  mobileMenu: 35,
  drawerBackdrop: 40,
  drawerPanel: 45,
  grainOverlay: 48,
  toast: 50
} as const
