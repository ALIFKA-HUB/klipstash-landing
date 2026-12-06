import {
  memo,
  useCallback,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
  type ReactNode
} from 'react'
import { ExternalLink, GitBranch, Play, Star } from 'lucide-react'
import type { NoteLink } from '../types'
import { getSafeExternalUrl, getSafeImageSrc } from '../utils/parsers'

const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }
const STAR_PILL_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}
const FALLBACK_BADGE_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)',
  color: 'var(--text-secondary)'
}

function formatStars(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
  return String(count)
}

function stopCardPropagation(e: MouseEvent<HTMLAnchorElement>): void {
  e.stopPropagation()
}

export interface SmartLinkCardProps {
  link: NoteLink
  compact?: boolean
  interactive?: boolean
}

/** Platform-aware smart link preview card for GitHub, social, YouTube, and web links. */
export const SmartLinkCard = memo(function SmartLinkCard({
  link,
  compact = false,
  interactive = true
}: SmartLinkCardProps): ReactElement {
  const [failedImgUrl, setFailedImgUrl] = useState<string | null>(null)
  const safeUrl = getSafeExternalUrl(link.url)
  const safeImageUrl = getSafeImageSrc(link.imageUrl)
  const showImage = Boolean(safeImageUrl && failedImgUrl !== safeImageUrl)

  const handleImageError = useCallback((): void => {
    if (safeImageUrl) {
      setFailedImgUrl(safeImageUrl)
    }
  }, [safeImageUrl])

  const wrap = (className: string, content: ReactNode): ReactElement => {
    if (interactive && safeUrl) {
      return (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopCardPropagation}
          className={className}
        >
          {content}
        </a>
      )
    }
    return <div className={className}>{content}</div>
  }

  if (link.meta.kind === 'github') {
    const githubMeta = link.meta
    return wrap(
      `smart-link-card block w-full rounded-xl border text-left ${compact ? 'p-2.5' : 'p-3'}`,
      <>
        <div className="flex items-center justify-between gap-2">
          <span
            className="flex min-w-0 items-center gap-1.5 text-xs font-semibold"
            style={TEXT_PRIMARY_STYLE}
          >
            <GitBranch
              size={13}
              strokeWidth={1.75}
              className="shrink-0"
              style={ACCENT_TEXT_STYLE}
            />
            <span className="font-mono-meta truncate">{githubMeta.ownerRepo}</span>
          </span>
          {githubMeta.stars !== null ? (
            <span
              className="font-mono-meta inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px]"
              style={STAR_PILL_STYLE}
            >
              <Star size={10} strokeWidth={1.75} />
              {formatStars(githubMeta.stars)}
            </span>
          ) : null}
        </div>
        {link.description ? (
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug" style={TEXT_SECONDARY_STYLE}>
            {link.description}
          </p>
        ) : null}
        <div
          className="mt-2 flex items-center justify-between text-[11px]"
          style={TEXT_MUTED_STYLE}
        >
          <span className="font-mono-meta">{githubMeta.language ?? 'github.com'}</span>
          <ExternalLink size={12} strokeWidth={1.75} />
        </div>
      </>
    )
  }

  if (link.meta.kind === 'social') {
    const socialMeta = link.meta
    return wrap(
      `smart-link-card block w-full rounded-xl border text-left ${compact ? 'p-2.5' : 'p-3'}`,
      <>
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono-meta truncate text-xs font-semibold"
            style={TEXT_PRIMARY_STYLE}
          >
            {socialMeta.handle ?? link.domain}
          </span>
          <span className="text-[11px] font-medium" style={ACCENT_TEXT_STYLE}>
            {link.source}
          </span>
        </div>
        {link.title ? (
          <div className="mt-1 line-clamp-2 text-[12px]" style={TEXT_SECONDARY_STYLE}>
            {link.title}
          </div>
        ) : link.fetchStatus === 'failed' ? (
          <div
            className="mt-1.5 inline-flex rounded-md px-2 py-0.5 text-[11px]"
            style={FALLBACK_BADGE_STYLE}
          >
            Login-wall resilient local card
          </div>
        ) : null}
        <div
          className="mt-1.5 flex items-center justify-between gap-2 text-[11px]"
          style={TEXT_MUTED_STYLE}
        >
          <span className="font-mono-meta truncate">{link.domain}</span>
          <ExternalLink size={12} strokeWidth={1.75} className="shrink-0" />
        </div>
      </>
    )
  }

  if (link.meta.kind === 'youtube') {
    const ytMeta = link.meta
    return wrap(
      `smart-link-card flex w-full items-center gap-2.5 overflow-hidden rounded-xl border text-left ${compact ? 'p-1.5' : 'p-2'}`,
      <>
        <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-black/30">
          {showImage && safeImageUrl ? (
            <img
              src={safeImageUrl}
              alt={link.title ?? 'YouTube video preview'}
              loading="lazy"
              onError={handleImageError}
              className="h-full w-full object-cover"
            />
          ) : null}
          <span
            className="absolute inset-0 flex items-center justify-center bg-black/30 text-white"
            aria-hidden="true"
          >
            <Play size={14} strokeWidth={1.75} />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="line-clamp-2 text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
            {link.title ?? 'YouTube Video'}
          </div>
          <div className="mt-0.5 truncate text-[11px]" style={TEXT_MUTED_STYLE}>
            {ytMeta.channel ?? link.domain}
          </div>
        </div>
      </>
    )
  }

  return wrap(
    `smart-link-card flex w-full items-start justify-between gap-2.5 rounded-xl border text-left ${compact ? 'p-2' : 'p-2.5'}`,
    <>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
          {link.title ?? link.domain}
        </div>
        {link.description ? (
          <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug" style={TEXT_SECONDARY_STYLE}>
            {link.description}
          </p>
        ) : (
          <p className="font-mono-meta mt-0.5 truncate text-[11px]" style={TEXT_MUTED_STYLE}>
            {link.url}
          </p>
        )}
      </div>
      {showImage && safeImageUrl ? (
        <img
          src={safeImageUrl}
          alt={link.title ?? link.domain}
          loading="lazy"
          onError={handleImageError}
          className="h-12 w-16 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <ExternalLink
          size={13}
          strokeWidth={1.75}
          className="mt-0.5 shrink-0"
          style={TEXT_MUTED_STYLE}
        />
      )}
    </>
  )
})
