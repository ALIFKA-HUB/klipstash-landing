import { Suspense, lazy, memo, type CSSProperties, type ReactElement } from 'react'
import type { Theme } from '../types'
import { DoubleBezel } from './DoubleBezel'
import { RevealOnScroll } from './RevealOnScroll'
import { SectionEyebrow } from './SectionEyebrow'

const LazyRemotionPlayerFrame = lazy(() => import('./RemotionPlayerFrame'))
const POSTER_SRC = `${import.meta.env.BASE_URL}media/klipstash-poster.png`

const HEADING_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const SUBTEXT_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const SPEC_PILL_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-surface)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)',
  boxShadow: 'var(--shadow-card)'
}
const ACCENT_DOT_STYLE: CSSProperties = { backgroundColor: 'var(--accent)' }
const FALLBACK_BAR_STYLE: CSSProperties = {
  borderTopColor: 'var(--border-subtle)',
  backgroundColor: 'var(--bg-surface)'
}
const SKELETON_CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)'
}

const PlayerPosterFallback = memo(function PlayerPosterFallback(): ReactElement {
  return (
    <DoubleBezel coreClassName="overflow-hidden">
      <div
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
          className="flex items-center justify-between gap-3 border-t px-4 py-3.5 sm:px-6"
          style={FALLBACK_BAR_STYLE}
        >
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-24 rounded-full" style={SKELETON_CHIP_STYLE} />
            <span className="h-9 w-9 rounded-full" style={SKELETON_CHIP_STYLE} />
            <span className="h-4 w-24 rounded-full" style={SKELETON_CHIP_STYLE} />
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="h-8 w-20 rounded-full" style={SKELETON_CHIP_STYLE} />
            <span className="h-8 w-24 rounded-full" style={SKELETON_CHIP_STYLE} />
            <span className="h-8 w-24 rounded-full" style={SKELETON_CHIP_STYLE} />
          </div>
        </div>
      </div>
    </DoubleBezel>
  )
})

export interface RemotionShowcaseSectionProps {
  theme: Theme
}

/**
 * Full-width 1080p60 product film cinema stage wrapped in Double-Bezel hardware framing
 * with code-split Remotion Player and crisp 16:9 poster fallback.
 */
export const RemotionShowcaseSection = memo(function RemotionShowcaseSection({
  theme
}: RemotionShowcaseSectionProps): ReactElement {
  return (
    <section
      id="demo-film"
      aria-labelledby="demo-film-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32 lg:px-8"
    >
      <RevealOnScroll>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[62ch]">
            <SectionEyebrow index="02" label="1080p60 product film" />
            <h2
              id="demo-film-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
              style={HEADING_STYLE}
            >
              Watch the full workflow in 18 seconds
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={SUBTEXT_STYLE}>
              Trigger Quick Capture, structure GitHub and Threads cards, catch duplicate links, and
              triage inside your local vault.
            </p>
          </div>

          <div
            className="font-mono-meta inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px]"
            style={SPEC_PILL_STYLE}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={ACCENT_DOT_STYLE}
            />
            <span>1920x1080 · 60 FPS · Theme Synced</span>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delayMs={100} className="mt-10 md:mt-12">
        <Suspense fallback={<PlayerPosterFallback />}>
          <LazyRemotionPlayerFrame theme={theme} />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
})
