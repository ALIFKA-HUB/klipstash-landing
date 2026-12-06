import { memo, type ReactElement } from 'react'
import {
  Easing,
  Interactive,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { getRemotionTheme } from '../theme'

interface AnimatedBrandMarkInnerProps {
  readonly size: number
  readonly theme: Theme
  readonly name: string
  readonly showGlow: boolean
}

const AnimatedBrandMarkInner = memo(function AnimatedBrandMarkInner({
  size,
  theme,
  name,
  showGlow
}: AnimatedBrandMarkInnerProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name={name}
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        scale: interpolate(frame, [0, 0.55 * fps], [0.84, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
          output: 'perceptual-scale'
        })
      }}
    >
      {showGlow ? (
        <div
          style={{
            position: 'absolute',
            inset: -Math.round(size * 0.24),
            borderRadius: Math.round(size * 0.36),
            background: `radial-gradient(circle, ${palette.accentSoft} 0%, transparent 72%)`,
            pointerEvents: 'none',
            opacity: interpolate(frame, [0.15 * fps, 0.7 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }),
            scale: interpolate(frame, [0.15 * fps, 0.7 * fps], [0.78, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 }),
              output: 'perceptual-scale'
            })
          }}
        />
      ) : null}

      <Interactive.Svg
        name="BrandMark Vector"
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'relative',
          display: 'block',
          filter:
            theme === 'dark'
              ? 'drop-shadow(0 12px 26px rgba(0, 0, 0, 0.45))'
              : 'drop-shadow(0 10px 22px rgba(35, 34, 32, 0.16))'
        }}
      >
        <Interactive.Rect
          name="BrandMark Card Frame"
          x="2"
          y="2"
          width="60"
          height="60"
          rx="15"
          fill="#141416"
          stroke={theme === 'dark' ? '#3F3F49' : '#2E2E35'}
          strokeWidth="2"
        />

        <Interactive.Rect
          name="BrandMark Left Monolith"
          x="16"
          y="18"
          width="9"
          height="28"
          rx="1.2"
          fill="#E8E6E1"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            opacity: interpolate(frame, [0.05 * fps, 0.42 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }),
            translate: interpolate(
              frame,
              [0.05 * fps, 0.55 * fps],
              ['0px 8px', '0px 0px'],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 200 })
              }
            ),
            scale: interpolate(frame, [0.05 * fps, 0.55 * fps], [0.85, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 }),
              output: 'perceptual-scale'
            })
          }}
        />

        <Interactive.Path
          name="BrandMark Amber Clip Wedge"
          d="M29 28L39 18H48L34 32L48 46H39L29 36V28Z"
          fill="#E09132"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'left center',
            opacity: interpolate(frame, [0.16 * fps, 0.52 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }),
            translate: interpolate(
              frame,
              [0.16 * fps, 0.68 * fps],
              ['10px -4px', '0px 0px'],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 180 })
              }
            ),
            scale: interpolate(frame, [0.16 * fps, 0.68 * fps], [0.76, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 180 }),
              output: 'perceptual-scale'
            })
          }}
        />
      </Interactive.Svg>
    </Interactive.Div>
  )
})

export interface AnimatedBrandMarkProps {
  readonly size?: number
  readonly theme?: Theme
  readonly delayFrames?: number
  readonly name?: string
  readonly showGlow?: boolean
}

/**
 * Animated Clipped Card / Subtle K mark matching BrandMark.tsx.
 * Left monolith and 45-degree amber clip wedge resolve via spring-interpolated inline styles.
 */
export const AnimatedBrandMark = memo(function AnimatedBrandMark({
  size = 96,
  theme = 'dark',
  delayFrames = 0,
  name = 'KlipStash BrandMark',
  showGlow = true
}: AnimatedBrandMarkProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <AnimatedBrandMarkInner
          size={size}
          theme={theme}
          name={name}
          showGlow={showGlow}
        />
      </Sequence>
    )
  }

  return (
    <AnimatedBrandMarkInner
      size={size}
      theme={theme}
      name={name}
      showGlow={showGlow}
    />
  )
})
