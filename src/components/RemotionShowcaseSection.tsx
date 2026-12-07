import { Suspense, lazy, memo, type CSSProperties, type ReactElement } from 'react'
import type { Theme } from '../types'
import { DoubleBezel } from './DoubleBezel'
import { RevealOnScroll } from './RevealOnScroll'
import { SectionEyebrow } from './SectionEyebrow'

const LazyRemotionPlayerFrame = lazy(() => import('./RemotionPlayerFrame'))
const POSTER_SRC = `${import.meta.env.BASE_URL}media/klipstash-poster.png`

const HEADING_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const SUBTEXT_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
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
          className="flex items-center justify-between gap-4 border-t px-5 py-4 sm:px-7 sm:py-5"
          style={FALLBACK_BAR_STYLE}
        >
          <div className="flex items-center gap-3">
            <span className="h-9 w-24 rounded-full" style={SKELETON_CHIP_STYLE} />
            <span className="h-9 w-9 rounded-full" style={SKELETON_CHIP_STYLE} />
            <span className="h-4 w-24 rounded-full" style={SKELETON_CHIP_STYLE} />
          </div>
          <div className="hidden items-center gap-2 sm:flex">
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
 * with gallery-grade whitespace and code-split Remotion Player.
 */
export const RemotionShowcaseSection = memo(function RemotionShowcaseSection({
  theme
}: RemotionShowcaseSectionProps): ReactElement {
  return (
    <section
      id="demo-film"
      aria-labelledby="demo-film-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-28 sm:px-6 sm:py-36 md:py-44 lg:px-8"
    >
      <RevealOnScroll>
        <div className="max-w-[58ch]">
          <SectionEyebrow index="02" label="1080p60 product film" />
          <h2
            id="demo-film-heading"
            className="mt-5 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
            style={HEADING_STYLE}
          >
            Watch the full workflow in 18 seconds
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-[17px]" style={SUBTEXT_STYLE}>
            Trigger Quick Capture, structure GitHub and Threads cards, catch duplicate links, and
            triage inside your local vault.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delayMs={100} className="mt-14 sm:mt-16 md:mt-20">
        <Suspense fallback={<PlayerPosterFallback />}>
          <LazyRemotionPlayerFrame theme={theme} />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
})
