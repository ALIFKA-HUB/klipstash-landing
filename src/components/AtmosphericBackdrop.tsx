import { memo, type CSSProperties, type ReactElement } from 'react'
import { Z_INDEX } from '../types'

const BACKDROP_LAYER_STYLE: CSSProperties = {
  zIndex: Z_INDEX.backdrop
}

const HERO_SPOTLIGHT_STYLE: CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 68% 44% at 50% 0%, var(--atmo-spotlight-hero) 0%, transparent 72%)'
}

const MID_SPOTLIGHT_STYLE: CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 62% 36% at 50% 52%, var(--atmo-spotlight-secondary) 0%, transparent 74%)'
}

const BOTTOM_SPOTLIGHT_STYLE: CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 66% 32% at 50% 100%, var(--atmo-spotlight-secondary) 0%, transparent 74%)'
}

const RAIL_BORDER_STYLE: CSSProperties = {
  borderColor: 'var(--atmo-rail-line)'
}

const GRAIN_LAYER_STYLE: CSSProperties = {
  zIndex: Z_INDEX.grainOverlay
}

/**
 * Calm three-layer Studio Reading Atmospheric Blueprint background:
 * 1) Soft radial warm-amber studio spotlights behind hero, film, and closing deck.
 * 2) Airy masked 96px architectural grid and quiet outer max-w-7xl margin rails.
 * 3) Viewport-fixed 2.6% SVG film-grain overlay for subtle tactile materiality.
 */
export const AtmosphericBackdrop = memo(function AtmosphericBackdrop(): ReactElement {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={BACKDROP_LAYER_STYLE}
      >
        {/* Top Hero radial amber dome */}
        <div className="absolute inset-x-0 top-0 h-[920px]" style={HERO_SPOTLIGHT_STYLE} />

        {/* Airy masked 96px architectural grid across hero stage */}
        <div className="atmo-grid-pattern absolute inset-x-0 top-0 h-[960px]" />

        {/* Mid-page warm ambient spotlight */}
        <div className="absolute inset-0" style={MID_SPOTLIGHT_STYLE} />

        {/* Footer ambient horizon glow */}
        <div className="absolute inset-x-0 bottom-0 h-[620px]" style={BOTTOM_SPOTLIGHT_STYLE} />

        {/* Quiet outer max-w-7xl structural margin rails */}
        <div className="mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-full border-x" style={RAIL_BORDER_STYLE} />
        </div>
      </div>

      {/* Viewport-fixed tactile film-grain layer (never scrolls) */}
      <div aria-hidden="true" className="film-grain-overlay" style={GRAIN_LAYER_STYLE} />
    </>
  )
})
