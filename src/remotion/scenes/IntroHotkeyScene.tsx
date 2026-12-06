import { memo, type ReactElement } from 'react'
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { AnimatedBrandMark } from '../primitives/AnimatedBrandMark'
import { KeycapSpring } from '../primitives/KeycapSpring'
import { StudioCanvas } from '../primitives/StudioCanvas'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

export type IntroHotkeySceneProps = {
  readonly theme: Theme
}

const INTRO_KEYS: readonly string[] = ['Ctrl', 'Shift', 'Space']

const IntroBrandLockup = memo(function IntroBrandLockup({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 22
      }}
    >
      <AnimatedBrandMark size={86} theme={theme} showGlow />
      <Interactive.Div
        name="Brand Wordmark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          opacity: interpolate(frame, [0.16 * fps, 0.52 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.16 * fps, 0.62 * fps],
            ['-14px 0px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            color: palette.textPrimary
          }}
        >
          KlipStash
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 500,
            color: palette.textMuted
          }}
        >
          Visual Research Vault for Windows
        </span>
      </Interactive.Div>
    </div>
  )
})

const IntroHeadlineBlock = memo(function IntroHeadlineBlock({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 20
      }}
    >
      <Interactive.Div
        name="Hero Display Headline"
        style={{
          fontFamily: FONT_SANS,
          fontSize: 86,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1.1,
          paddingBottom: 6,
          color: palette.textPrimary,
          opacity: interpolate(frame, [0.32 * fps, 0.72 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.32 * fps, 0.85 * fps],
            ['0px 28px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        <span>Catch fast. </span>
        <span style={{ color: palette.accentText }}>Find anytime.</span>
      </Interactive.Div>

      <Interactive.Div
        name="Hero Subtitle"
        style={{
          fontFamily: FONT_SANS,
          fontSize: 26,
          fontWeight: 400,
          lineHeight: 1.48,
          maxWidth: 820,
          color: palette.textSecondary,
          opacity: interpolate(frame, [0.58 * fps, 0.98 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.58 * fps, 1.05 * fps],
            ['0px 18px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        Trigger Quick Capture from any window, paste a URL or screenshot, and keep every link searchable offline.
      </Interactive.Div>
    </div>
  )
})

const IntroArchitectureStrip = memo(function IntroArchitectureStrip({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const items: readonly string[] = [
    'Global Windows Hotkey',
    'Local SQLite Storage',
    'Zero Cloud Accounts'
  ]

  return (
    <Interactive.Div
      name="Architecture Spec Strip"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 24,
        padding: '12px 24px',
        borderRadius: 12,
        backgroundColor: palette.bgSurface,
        border: `1px solid ${palette.borderSubtle}`,
        fontFamily: FONT_MONO,
        fontSize: 15,
        color: palette.textSecondary,
        opacity: interpolate(frame, [1.45 * fps, 1.9 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [1.45 * fps, 1.98 * fps],
          ['0px 16px', '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 })
          }
        )
      }}
    >
      {items.map((label, index) => (
        <div
          key={label}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 24
          }}
        >
          <span>{label}</span>
          {index < items.length - 1 ? (
            <span
              aria-hidden="true"
              style={{
                width: 1,
                height: 16,
                backgroundColor: palette.borderStrong,
                display: 'inline-block'
              }}
            />
          ) : null}
        </div>
      ))}
    </Interactive.Div>
  )
})

/**
 * Scene 1 (0..216f): Brand reveal, core headline, and tactile Ctrl + Shift + Space hotkey wave.
 */
export const IntroHotkeyScene = memo(function IntroHotkeyScene({
  theme
}: IntroHotkeySceneProps): ReactElement {
  return (
    <StudioCanvas
      theme={theme}
      padding={84}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        gap: 44
      }}
    >
      <IntroBrandLockup theme={theme} />
      <IntroHeadlineBlock theme={theme} />

      <div style={{ marginTop: 8 }}>
        <KeycapSpring
          keys={INTRO_KEYS}
          theme={theme}
          size="lg"
          delayFrames={46}
          pressDelayFrames={14}
          name="Global Hotkey Chord"
        />
      </div>

      <IntroArchitectureStrip theme={theme} />
    </StudioCanvas>
  )
})
