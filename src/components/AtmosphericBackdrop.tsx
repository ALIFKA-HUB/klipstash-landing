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

const CROSSHAIR_STYLE: CSSProperties = {
  color: 'var(--text-muted)'
}

const GRAIN_LAYER_STYLE: CSSProperties = {
  zIndex: Z_INDEX.grainOverlay
}

/**
 * Three-layer Studio Reading Atmospheric Blueprint background:
 * 1) Radial warm-amber studio spotlights behind hero, film, and closing deck.
 * 2) Masked 48px architectural blueprint grid and max-w-7xl structural guide rails.
 * 3) Viewport-fixed 3.2% SVG film-grain overlay for tactile physical depth.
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
        <div className="absolute inset-x-0 top-0 h-[860px]" style={HERO_SPOTLIGHT_STYLE} />

        {/* Masked 48px architectural grid across hero stage */}
        <div className="atmo-grid-pattern absolute inset-x-0 top-0 h-[920px]" />

        {/* Mid-page warm ambient spotlight + secondary masked grid */}
        <div className="absolute inset-0" style={MID_SPOTLIGHT_STYLE} />
        <div className="atmo-grid-pattern-lower absolute inset-x-0 top-[36%] h-[780px] opacity-75" />

        {/* Footer ambient horizon glow */}
        <div className="absolute inset-x-0 bottom-0 h-[560px]" style={BOTTOM_SPOTLIGHT_STYLE} />

        {/* Full-height structural max-w-7xl vertical rails with corner crosshair ticks */}
        <div className="mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative h-full border-x" style={RAIL_BORDER_STYLE}>
            <div
              className="hidden h-full border-r opacity-45 xl:block"
              style={{ ...RAIL_BORDER_STYLE, width: '33.3333%' }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-2/3 hidden border-l opacity-45 xl:block"
              style={RAIL_BORDER_STYLE}
            />
            <span
              className="font-mono-meta absolute top-[92px] -left-[5px] select-none text-[11px] leading-none opacity-60"
              style={CROSSHAIR_STYLE}
            >
              +
            </span>
            <span
              className="font-mono-meta absolute top-[92px] -right-[5px] select-none text-[11px] leading-none opacity-60"
              style={CROSSHAIR_STYLE}
            >
              +
            </span>
          </div>
        </div>
      </div>

      {/* Viewport-fixed tactile film-grain layer (never scrolls) */}
      <div aria-hidden="true" className="film-grain-overlay" style={GRAIN_LAYER_STYLE} />
    </>
  )
})
