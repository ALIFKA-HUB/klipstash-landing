import { Fragment, memo, type ReactElement } from 'react'
import {
  Easing,
  Interactive,
  Sequence,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { FONT_MONO, getRemotionTheme } from '../theme'

const DEFAULT_KEYS: readonly string[] = ['Ctrl', 'Shift', 'Space']

interface KeycapItemProps {
  readonly label: string
  readonly theme: Theme
  readonly size: 'md' | 'lg'
  readonly pressDelayFrames: number
}

const KeycapItem = memo(function KeycapItem({
  label,
  theme,
  size,
  pressDelayFrames
}: KeycapItemProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const pressFrame = frame - pressDelayFrames
  const isWide = label.toLowerCase() === 'space'
  const height = size === 'lg' ? 68 : 52
  const fontSize = size === 'lg' ? 24 : 18
  const minWidth = isWide ? (size === 'lg' ? 196 : 148) : size === 'lg' ? 96 : 74
  const paddingX = size === 'lg' ? 24 : 18
  const radius = size === 'lg' ? 14 : 11

  const borderColor = interpolateColors(
    pressFrame,
    [0.42 * fps, 0.56 * fps, 0.88 * fps, 1.15 * fps],
    [palette.borderStrong, palette.accent, palette.accentBright, palette.borderStrong]
  )

  const labelColor = interpolateColors(
    pressFrame,
    [0.42 * fps, 0.56 * fps, 0.95 * fps],
    [palette.textPrimary, palette.accentText, palette.textPrimary]
  )

  const baseShadowDepth = interpolate(
    pressFrame,
    [0.42 * fps, 0.56 * fps, 0.86 * fps],
    [6, 1, 6],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.spring({ damping: 18, stiffness: 260 })
    }
  )

  const glowIntensity = interpolate(
    pressFrame,
    [0.44 * fps, 0.58 * fps, 1.1 * fps],
    [0, 1, 0.25],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Amber press glow ring driven purely by frame interpolation */}
      <div
        style={{
          position: 'absolute',
          inset: -10,
          borderRadius: radius + 8,
          border: `2px solid ${palette.accent}`,
          backgroundColor: palette.accentSoft,
          pointerEvents: 'none',
          opacity: interpolate(
            pressFrame,
            [0.45 * fps, 0.58 * fps, 1.05 * fps],
            [0, 0.85, 0],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }
          ),
          scale: interpolate(
            pressFrame,
            [0.45 * fps, 0.62 * fps, 1.05 * fps],
            [0.92, 1.06, 1.14],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              output: 'perceptual-scale'
            }
          )
        }}
      />

      <kbd
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth,
          height,
          paddingLeft: paddingX,
          paddingRight: paddingX,
          borderRadius: radius,
          fontFamily: FONT_MONO,
          fontSize,
          fontWeight: 600,
          letterSpacing: '-0.02em',
          color: labelColor,
          background: `linear-gradient(180deg, ${palette.keycapTop} 0%, ${palette.keycapBottom} 100%)`,
          border: `1.5px solid ${borderColor}`,
          boxShadow: `inset 0 1px 0 ${palette.glassTopHighlight}, 0 ${baseShadowDepth.toFixed(1)}px 0 ${
            theme === 'dark' ? '#0C0C0E' : '#CFCAC0'
          }, 0 0 ${Math.round(28 * glowIntensity)}px ${palette.accentSoft}`,
          translate: interpolate(
            pressFrame,
            [0.42 * fps, 0.56 * fps, 0.88 * fps],
            ['0px 0px', '0px 5px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 18, stiffness: 260 })
            }
          ),
          scale: interpolate(
            pressFrame,
            [0.42 * fps, 0.56 * fps, 0.88 * fps],
            [1, 0.965, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 18, stiffness: 260 }),
              output: 'perceptual-scale'
            }
          ),
          userSelect: 'none'
        }}
      >
        {label}
      </kbd>
    </div>
  )
})

interface KeycapSpringInnerProps {
  readonly keys: readonly string[]
  readonly theme: Theme
  readonly size: 'md' | 'lg'
  readonly pressDelayFrames: number
  readonly name: string
}

const KeycapSpringInner = memo(function KeycapSpringInner({
  keys,
  theme,
  size,
  pressDelayFrames,
  name
}: KeycapSpringInnerProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name={name}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'lg' ? 18 : 12,
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.45 * fps], ['0px 18px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        }),
        scale: interpolate(frame, [0, 0.45 * fps], [0.94, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
          output: 'perceptual-scale'
        })
      }}
    >
      {keys.map((keyLabel, index) => (
        <Fragment key={`${keyLabel}-${index}`}>
          <KeycapItem
            label={keyLabel}
            theme={theme}
            size={size}
            pressDelayFrames={pressDelayFrames + index * 2}
          />
          {index < keys.length - 1 ? (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: size === 'lg' ? 24 : 18,
                fontWeight: 500,
                color: palette.textMuted,
                lineHeight: 1
              }}
            >
              +
            </span>
          ) : null}
        </Fragment>
      ))}
    </Interactive.Div>
  )
})

export interface KeycapSpringProps {
  readonly keys?: readonly string[]
  readonly theme: Theme
  readonly delayFrames?: number
  readonly pressDelayFrames?: number
  readonly size?: 'md' | 'lg'
  readonly name?: string
}

/**
 * Mechanical keycap shortcut cluster (default Ctrl + Shift + Space)
 * with spring press dip, bevel compression, and amber glow ring.
 */
export const KeycapSpring = memo(function KeycapSpring({
  keys = DEFAULT_KEYS,
  theme,
  delayFrames = 0,
  pressDelayFrames = 0,
  size = 'lg',
  name = 'Shortcut Keycap Cluster'
}: KeycapSpringProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <KeycapSpringInner
          keys={keys}
          theme={theme}
          size={size}
          pressDelayFrames={pressDelayFrames}
          name={name}
        />
      </Sequence>
    )
  }

  return (
    <KeycapSpringInner
      keys={keys}
      theme={theme}
      size={size}
      pressDelayFrames={pressDelayFrames}
      name={name}
    />
  )
})
