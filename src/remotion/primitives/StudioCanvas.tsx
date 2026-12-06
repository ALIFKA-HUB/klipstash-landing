import { memo, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { FONT_SANS, getRemotionTheme } from '../theme'

interface StudioAmbientRimProps {
  readonly theme: Theme
}

/**
 * Isolated frame-subscribed ambient top-edge rim vignette and hairline highlight.
 * Scoped to its own leaf component so StudioCanvas children do not re-render on every frame.
 */
const StudioAmbientRim = memo(function StudioAmbientRim({
  theme
}: StudioAmbientRimProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1
      }}
    >
      <Interactive.Div
        name="Ambient Top Rim Glow"
        style={{
          position: 'absolute',
          top: -220,
          left: '50%',
          width: 1380,
          height: 520,
          marginLeft: -690,
          borderRadius: '50%',
          background: `radial-gradient(ellipse at 50% 45%, ${palette.ambientRim} 0%, transparent 68%)`,
          opacity: interpolate(frame, [0, 0.65 * fps, 2.5 * fps], [0, 1, 0.86], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0, 0.8 * fps], [0.88, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 }),
            output: 'perceptual-scale'
          })
        }}
      />

      <Interactive.Div
        name="Top Edge Refraction Hairline"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          width: 820,
          height: 2,
          marginLeft: -410,
          background: `linear-gradient(90deg, transparent 0%, ${palette.accent} 50%, transparent 100%)`,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 0.72], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0, 0.7 * fps], [0.45, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 }),
            output: 'perceptual-scale'
          })
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at 50% 42%, transparent 56%, rgba(8, 8, 10, 0.56) 100%)'
              : 'radial-gradient(ellipse at 50% 42%, transparent 60%, rgba(164, 156, 138, 0.16) 100%)'
        }}
      />
    </div>
  )
})

export interface StudioCanvasProps {
  readonly theme: Theme
  readonly children?: ReactNode
  readonly showGrid?: boolean
  readonly showTopRim?: boolean
  readonly padding?: number
  readonly style?: CSSProperties
}

/**
 * 1920x1080 Studio Reading architectural backdrop with fine drafting grid hairlines
 * and frame-driven warm amber top-edge rim lighting. Zero CSS animations.
 */
export const StudioCanvas = memo(function StudioCanvas({
  theme,
  children,
  showGrid = true,
  showTopRim = true,
  padding = 72,
  style
}: StudioCanvasProps): ReactElement {
  const palette = getRemotionTheme(theme)

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bgCanvas,
        color: palette.textPrimary,
        fontFamily: FONT_SANS,
        overflow: 'hidden',
        WebkitFontSmoothing: 'antialiased'
      }}
    >
      {showGrid ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage: `linear-gradient(to right, ${palette.gridHairline} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridHairline} 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 84% 78% at 50% 45%, #000000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 78% at 50% 45%, #000000 35%, transparent 100%)'
          }}
        />
      ) : null}

      {showTopRim ? <StudioAmbientRim theme={theme} /> : null}

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding,
          display: 'flex',
          flexDirection: 'column',
          ...style
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  )
})
