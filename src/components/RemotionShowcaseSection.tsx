import { Suspense, lazy, memo, type CSSProperties, type ReactElement } from 'react'
import type { Theme } from '../types'

const LazyRemotionPlayerFrame = lazy(() => import('./RemotionPlayerFrame'))
const POSTER_SRC = `${import.meta.env.BASE_URL}media/klipstash-poster.png`

const FALLBACK_BAR_STYLE: CSSProperties = {
  borderTopColor: 'var(--border-subtle)',
  backgroundColor: 'var(--bg-surface)'
}
const SKELETON_CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)'
}

const PlayerPosterFallback = memo(function PlayerPosterFallback(): ReactElement {
  return (
    <div className="film-frame">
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
    </div>
  )
})

export interface RemotionShowcaseSectionProps {
  theme: Theme
}

export const RemotionShowcaseSection = memo(function RemotionShowcaseSection({
  theme
}: RemotionShowcaseSectionProps): ReactElement {
  return (
    <section id="demo-film" aria-labelledby="demo-film-heading" className="layout landing-section">
      <h2 id="demo-film-heading">See the whole workflow.</h2>
      <p className="subtitle">From a quick capture to a searchable collection in 18 seconds.</p>
      <Suspense fallback={<PlayerPosterFallback />}>
        <LazyRemotionPlayerFrame theme={theme} />
      </Suspense>
    </section>
  )
})
