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
import {
  getSocialSafeZone,
  resolveSocialFormat,
  type SocialSafeZone
} from './socialTimeline'

interface SocialAmbientRimProps {
  readonly theme: Theme
  readonly width: number
  readonly height: number
}

/**
 * Isolated frame-subscribed top refraction glow and architectural hairline
 * adapted to both 9:16 portrait and 1:1 square aspect ratios.
 */
const SocialAmbientRim = memo(function SocialAmbientRim({
  theme,
  width,
  height
}: SocialAmbientRimProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)
  const isVertical = resolveSocialFormat(width, height) === 'vertical'

  const glowWidth = Math.round(width * (isVertical ? 1.18 : 1.08))
  const glowHeight = Math.round(height * (isVertical ? 0.34 : 0.44))
  const hairlineWidth = Math.round(width * 0.62)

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
        name="Social Ambient Top Rim Glow"
        style={{
          position: 'absolute',
          top: -Math.round(glowHeight * 0.44),
          left: '50%',
          width: glowWidth,
          height: glowHeight,
          marginLeft: -Math.round(glowWidth / 2),
          borderRadius: '50%',
          background: `radial-gradient(ellipse at 50% 45%, ${palette.ambientRim} 0%, transparent 68%)`,
          opacity: interpolate(frame, [0, 0.55 * fps, 2.2 * fps], [0, 1, 0.88], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0, 0.7 * fps], [0.88, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 }),
            output: 'perceptual-scale'
          })
        }}
      />

      <Interactive.Div
        name="Social Top Edge Refraction Hairline"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          width: hairlineWidth,
          height: 2,
          marginLeft: -Math.round(hairlineWidth / 2),
          background: `linear-gradient(90deg, transparent 0%, ${palette.accent} 50%, transparent 100%)`,
          opacity: interpolate(frame, [0, 0.45 * fps], [0, 0.78], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0, 0.65 * fps], [0.48, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 }),
            output: 'perceptual-scale'
          })
        }}
      />

      {/* Subtle warm lower horizon counterbalance for portrait framing */}
      {isVertical ? (
        <div
          style={{
            position: 'absolute',
            bottom: -180,
            left: '50%',
            width: Math.round(width * 0.92),
            height: 420,
            marginLeft: -Math.round((width * 0.92) / 2),
            borderRadius: '50%',
            background: `radial-gradient(ellipse at 50% 50%, ${palette.accentSoft} 0%, transparent 72%)`,
            opacity: interpolate(frame, [0.15 * fps, 0.8 * fps], [0, 0.65], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            })
          }}
        />
      ) : null}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at 50% 44%, transparent 54%, rgba(8, 8, 10, 0.54) 100%)'
              : 'radial-gradient(ellipse at 50% 44%, transparent 58%, rgba(164, 156, 138, 0.16) 100%)'
        }}
      />
    </div>
  )
})

export interface VerticalCanvasProps {
  readonly theme: Theme
  readonly children?: ReactNode
  readonly showGrid?: boolean
  readonly showTopRim?: boolean
  readonly safeZoneOverride?: Partial<SocialSafeZone>
  readonly style?: CSSProperties
}

/**
 * Responsive Studio Reading backdrop for 9:16 (1080x1920) and 1:1 (1080x1080) social cuts.
 * Applies drafting hairlines, warm amber top refraction glow, and platform safe-zone insets.
 */
export const VerticalCanvas = memo(function VerticalCanvas({
  theme,
  children,
  showGrid = true,
  showTopRim = true,
  safeZoneOverride,
  style
}: VerticalCanvasProps): ReactElement {
  const { width, height } = useVideoConfig()
  const palette = getRemotionTheme(theme)
  const baseSafeZone = getSocialSafeZone(width, height)
  const isVertical = resolveSocialFormat(width, height) === 'vertical'

  const safeZone: SocialSafeZone = {
    top: safeZoneOverride?.top ?? baseSafeZone.top,
    right: safeZoneOverride?.right ?? baseSafeZone.right,
    bottom: safeZoneOverride?.bottom ?? baseSafeZone.bottom,
    left: safeZoneOverride?.left ?? baseSafeZone.left
  }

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
            backgroundSize: isVertical ? '54px 54px' : '60px 60px',
            maskImage: isVertical
              ? 'radial-gradient(ellipse 88% 72% at 50% 44%, #000000 32%, transparent 100%)'
              : 'radial-gradient(ellipse 84% 82% at 50% 48%, #000000 34%, transparent 100%)',
            WebkitMaskImage: isVertical
              ? 'radial-gradient(ellipse 88% 72% at 50% 44%, #000000 32%, transparent 100%)'
              : 'radial-gradient(ellipse 84% 82% at 50% 48%, #000000 34%, transparent 100%)'
          }}
        />
      ) : null}

      {showTopRim ? (
        <SocialAmbientRim theme={theme} width={width} height={height} />
      ) : null}

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          paddingTop: safeZone.top,
          paddingRight: safeZone.right,
          paddingBottom: safeZone.bottom,
          paddingLeft: safeZone.left,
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
