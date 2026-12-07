import { Suspense, lazy, memo, type CSSProperties, type ReactElement } from 'react'
import type { Theme } from '../types'

const LazyRemotionPlayerFrame = lazy(() => import('./RemotionPlayerFrame'))
const POSTER_SRC = `${import.meta.env.BASE_URL}media/klipstash-poster.png`

const HEADING_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const SUBTEXT_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const FALLBACK_FRAME_STYLE: CSSProperties = {
  borderColor: 'var(--border-subtle)',
  backgroundColor: 'var(--bg-canvas)'
}
const FALLBACK_BAR_STYLE: CSSProperties = {
  borderTopColor: 'var(--border-subtle)',
  backgroundColor: 'var(--bg-surface)'
}
const SKELETON_CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)'
}

const PlayerPosterFallback = memo(function PlayerPosterFallback(): ReactElement {
  return (
    <div
      className="surface-card overflow-hidden rounded-2xl border"
      style={FALLBACK_FRAME_STYLE}
      aria-busy="true"
      aria-label="Loading interactive product film player"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <img
          src={POSTER_SRC}
          alt="KlipStash Quick Capture window enriching a GitHub repository card"
          width={1920}
          height={1080}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div
        className="flex items-center justify-between gap-3 border-t px-4 py-3.5 sm:px-5"
        style={FALLBACK_BAR_STYLE}
      >
        <div className="flex items-center gap-2.5">
          <span className="h-9 w-20 rounded-lg" style={SKELETON_CHIP_STYLE} />
          <span className="h-9 w-9 rounded-lg" style={SKELETON_CHIP_STYLE} />
          <span className="h-4 w-24 rounded-md" style={SKELETON_CHIP_STYLE} />
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="h-8 w-20 rounded-lg" style={SKELETON_CHIP_STYLE} />
          <span className="h-8 w-24 rounded-lg" style={SKELETON_CHIP_STYLE} />
          <span className="h-8 w-24 rounded-lg" style={SKELETON_CHIP_STYLE} />
        </div>
      </div>
    </div>
  )
})

export interface RemotionShowcaseSectionProps {
  theme: Theme
}

/**
 * Full-width 1080p60 product film showcase with code-split Remotion Player
 * and crisp 16:9 poster fallback matching Studio Reading chrome.
 */
export const RemotionShowcaseSection = memo(function RemotionShowcaseSection({
  theme
}: RemotionShowcaseSectionProps): ReactElement {
  return (
    <section
      id="demo-film"
      aria-labelledby="demo-film-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="max-w-[62ch]">
        <h2
          id="demo-film-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={HEADING_STYLE}
        >
          Watch the full workflow in 18 seconds
        </h2>
        <p className="mt-3 text-base leading-relaxed" style={SUBTEXT_STYLE}>
          Trigger Quick Capture, structure GitHub and Threads cards, catch duplicate links, and
          triage inside your local vault.
        </p>
      </div>

      <div className="mt-8 md:mt-10">
        <Suspense fallback={<PlayerPosterFallback />}>
          <LazyRemotionPlayerFrame theme={theme} />
        </Suspense>
      </div>
    </section>
  )
})
