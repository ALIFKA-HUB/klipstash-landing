import { memo, type ReactElement } from 'react'
import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { slide } from '@remotion/transitions/slide'
import {
  AlertTriangle,
  ArrowUpRight,
  AtSign,
  Database,
  Download,
  FolderArchive,
  GitBranch,
  Hash,
  ShieldCheck
} from 'lucide-react'
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { AnimatedBrandMark } from '../primitives/AnimatedBrandMark'
import { KeycapSpring } from '../primitives/KeycapSpring'
import {
  GitHubSmartCardMotion,
  VaultNoteCardMotion
} from '../primitives/SmartCardMotion'
import { SpotlightShell } from '../primitives/SpotlightShell'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'
import {
  SOCIAL_BEAT_DURATIONS,
  SOCIAL_TRANSITION_FRAMES
} from './socialTimeline'
import { VerticalCanvas } from './VerticalCanvas'

export type KlipStashVerticalReelProps = {
  readonly theme?: Theme
}

const HOTKEY_CHORD: readonly string[] = ['Ctrl', 'Shift', 'Space']
const REEL_URL_SEGMENT = 'github.com/vercel/ai'
const REEL_TAG_SEGMENT = ' #ai-sdk'
const REEL_TYPED_INPUT = `${REEL_URL_SEGMENT}${REEL_TAG_SEGMENT}`

/* -------------------------------------------------------------------------- */
/* Beat 1 (0.00s - 3.75s, 225f): Brand Mark, Headline, and Tactile Hotkey     */
/* -------------------------------------------------------------------------- */

const ReelHookContent = memo(function ReelHookContent({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const pillars: readonly string[] = [
    'Global Hotkey',
    'Offline SQLite',
    'Zero Accounts'
  ]

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        flex: 1,
        gap: 44
      }}
    >
      {/* Top eyebrow pill */}
      <Interactive.Div
        name="Reel Hook Eyebrow"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 20px',
          borderRadius: 999,
          backgroundColor: palette.bgSurface,
          border: `1.5px solid ${palette.borderSubtle}`,
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: palette.accentText,
          opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(frame, [0, 0.45 * fps], ['0px 14px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 })
          })
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: palette.accent,
            display: 'inline-block'
          }}
        />
        <span>Windows Research Vault</span>
      </Interactive.Div>

      {/* BrandMark + Wordmark */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20
        }}
      >
        <AnimatedBrandMark
          size={136}
          theme={theme}
          showGlow
          name="Reel KlipStash BrandMark"
        />

        <Interactive.Div
          name="Reel Brand Wordmark"
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            color: palette.textPrimary,
            opacity: interpolate(frame, [0.16 * fps, 0.5 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }),
            translate: interpolate(
              frame,
              [0.16 * fps, 0.58 * fps],
              ['0px 14px', '0px 0px'],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 200 })
              }
            )
          }}
        >
          KlipStash
        </Interactive.Div>
      </div>

      {/* Stacked mobile-first display headline */}
      <Interactive.Div
        name="Reel Hero Headline"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity: interpolate(frame, [0.28 * fps, 0.68 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.28 * fps, 0.78 * fps],
            ['0px 26px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.04,
            color: palette.textPrimary
          }}
        >
          Catch fast.
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.04,
            paddingBottom: 6,
            color: palette.accentText
          }}
        >
          Find anytime.
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Reel Hero Subtitle"
        style={{
          fontFamily: FONT_SANS,
          fontSize: 30,
          fontWeight: 400,
          lineHeight: 1.44,
          maxWidth: 780,
          color: palette.textSecondary,
          opacity: interpolate(frame, [0.5 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.5 * fps, 0.96 * fps],
            ['0px 16px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        Summon Quick Capture from any app and save links into a private local vault.
      </Interactive.Div>

      {/* Tactile hotkey tray */}
      <Interactive.Div
        name="Reel Hotkey Tray"
        style={{
          padding: '28px 36px',
          borderRadius: 24,
          backgroundColor: palette.bgSurface,
          border: `1.5px solid ${palette.borderStrong}`,
          boxShadow: palette.shadowCard,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          opacity: interpolate(frame, [0.62 * fps, 0.98 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0.62 * fps, 1.08 * fps], [0.94, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 }),
            output: 'perceptual-scale'
          })
        }}
      >
        <KeycapSpring
          keys={HOTKEY_CHORD}
          theme={theme}
          size="lg"
          delayFrames={36}
          pressDelayFrames={16}
          name="Reel Global Hotkey Chord"
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 17,
            fontWeight: 500,
            color: palette.textMuted
          }}
        >
          Instant Windows Quick Capture
        </span>
      </Interactive.Div>

      {/* Bottom architectural pillars */}
      <Interactive.Div
        name="Reel Hook Spec Strip"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          padding: '12px 24px',
          borderRadius: 14,
          backgroundColor: palette.bgSurface,
          border: `1px solid ${palette.borderSubtle}`,
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 500,
          color: palette.textSecondary,
          opacity: interpolate(frame, [1.2 * fps, 1.65 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          })
        }}
      >
        {pillars.map((label, index) => (
          <div
            key={label}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}
          >
            <span>{label}</span>
            {index < pillars.length - 1 ? (
              <span
                aria-hidden="true"
                style={{
                  width: 1,
                  height: 18,
                  backgroundColor: palette.borderStrong,
                  display: 'inline-block'
                }}
              />
            ) : null}
          </div>
        ))}
      </Interactive.Div>
    </div>
  )
})

const ReelHookBeat = memo(function ReelHookBeat({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  return (
    <VerticalCanvas theme={theme}>
      <ReelHookContent theme={theme} />
    </VerticalCanvas>
  )
})

/* -------------------------------------------------------------------------- */
/* Beat 2 (3.50s - 8.00s, 270f): Spotlight, GitHub Card, Duplicate Guard      */
/* Preview still --frame=340 lands at local frame 130 (2.17s into Beat 2).    */
/* -------------------------------------------------------------------------- */

const ReelCaptureHeader = memo(function ReelCaptureHeader({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Reel Capture Heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 14,
        opacity: interpolate(frame, [0, 0.32 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.42 * fps], ['0px 18px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        })
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '7px 15px',
          borderRadius: 9,
          backgroundColor: palette.accentSoft,
          border: `1px solid ${palette.accentBorder}`,
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: palette.accentText
        }}
      >
        01 / SMART CAPTURE
      </span>

      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 64,
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1.08,
          color: palette.textPrimary
        }}
      >
        <div>Paste a link.</div>
        <div style={{ color: palette.accentText }}>Enriched &amp; guarded.</div>
      </div>
    </Interactive.Div>
  )
})

const ReelSpotlightTypingAndGuard = memo(function ReelSpotlightTypingAndGuard({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const charCount = Math.floor(
    interpolate(frame, [0.16 * fps, 0.96 * fps], [0, REEL_TYPED_INPUT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    })
  )

  const typedUrl = REEL_TYPED_INPUT.slice(
    0,
    Math.min(charCount, REEL_URL_SEGMENT.length)
  )
  const typedTag =
    charCount > REEL_URL_SEGMENT.length
      ? REEL_TYPED_INPUT.slice(REEL_URL_SEGMENT.length, charCount)
      : ''

  const caretVisible = frame < 1.35 * fps && Math.floor(frame / 14) % 2 === 0

  const inputBorderColor = interpolateColors(
    frame,
    [0.12 * fps, 0.45 * fps, 1.35 * fps],
    [palette.borderSubtle, palette.accentBorder, palette.accent]
  )

  const guardBorderColor = interpolateColors(
    frame,
    [1.25 * fps, 1.7 * fps, 2.25 * fps],
    [palette.borderStrong, palette.accent, palette.accentBright]
  )

  const ctaPulse = interpolate(
    frame,
    [2.0 * fps, 2.22 * fps, 2.55 * fps],
    [0, 1, 0.4],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Typed URL + inline #tag input box */}
      <div
        style={{
          minHeight: 78,
          borderRadius: 14,
          padding: '18px 22px',
          backgroundColor: palette.bgCanvas,
          border: `1.5px solid ${inputBorderColor}`,
          display: 'flex',
          alignItems: 'center',
          fontFamily: FONT_MONO,
          fontSize: 27,
          fontWeight: 500,
          letterSpacing: '-0.02em',
          lineHeight: 1.35
        }}
      >
        <span style={{ color: palette.textPrimary, whiteSpace: 'pre' }}>
          {typedUrl}
        </span>
        {typedTag ? (
          <span
            style={{
              color: palette.accentText,
              fontWeight: 600,
              whiteSpace: 'pre'
            }}
          >
            {typedTag}
          </span>
        ) : null}
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            width: 3,
            height: 30,
            marginLeft: 4,
            borderRadius: 2,
            backgroundColor: palette.accent,
            opacity: caretVisible ? 1 : 0
          }}
        />
      </div>

      {/* Live detected source and tag chips */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 9,
              backgroundColor: palette.bgSubtle,
              border: `1px solid ${palette.borderStrong}`,
              color: palette.textPrimary,
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 600,
              opacity: interpolate(frame, [0.55 * fps, 0.82 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              }),
              scale: interpolate(frame, [0.55 * fps, 0.9 * fps], [0.88, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 180 }),
                output: 'perceptual-scale'
              })
            }}
          >
            <GitBranch size={16} strokeWidth={1.8} color={palette.accentText} />
            <span>GitHub</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '7px 14px',
              borderRadius: 9,
              backgroundColor: palette.accentSoft,
              border: `1px solid ${palette.accentBorder}`,
              color: palette.accentText,
              fontFamily: FONT_MONO,
              fontSize: 15.5,
              fontWeight: 600,
              opacity: interpolate(frame, [0.78 * fps, 1.05 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              }),
              scale: interpolate(frame, [0.78 * fps, 1.12 * fps], [0.88, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 180 }),
                output: 'perceptual-scale'
              })
            }}
          >
            <Hash size={14} strokeWidth={1.8} />
            <span>ai-sdk</span>
          </div>
        </div>

        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14.5,
            color: palette.textMuted,
            opacity: interpolate(frame, [0.9 * fps, 1.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            })
          }}
        >
          Auto-enriched offline
        </span>
      </div>

      {/* Enriched GitHub Repository Smart Card */}
      <GitHubSmartCardMotion
        theme={theme}
        ownerRepo="vercel/ai"
        description="The AI Toolkit for TypeScript. Build AI-powered applications with React, Svelte, Vue, and Solid."
        stars="14.8k"
        language="TypeScript"
        languageColor="#3178C6"
        delayFrames={44}
        name="Reel GitHub Smart Card"
      />

      {/* Amber Duplicate Link Guard Pill */}
      <Interactive.Div
        name="Reel Duplicate Link Guard Pill"
        style={{
          borderRadius: 16,
          padding: '18px 22px',
          backgroundColor: palette.accentSoft,
          border: `1.5px solid ${guardBorderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          opacity: interpolate(frame, [1.2 * fps, 1.56 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [1.2 * fps, 1.66 * fps],
            ['0px 18px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 185 })
            }
          ),
          scale: interpolate(frame, [1.2 * fps, 1.66 * fps], [0.96, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 185 }),
            output: 'perceptual-scale'
          })
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 700,
              color: palette.textPrimary
            }}
          >
            <AlertTriangle size={20} strokeWidth={2} color={palette.accent} />
            <span>Already saved 2d ago</span>
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              color: palette.textSecondary
            }}
          >
            Duplicate Guard matched normalized URL
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 18px',
            borderRadius: 11,
            backgroundColor: palette.btnPrimaryBg,
            color: palette.btnPrimaryFg,
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            flexShrink: 0,
            boxShadow: `0 0 0 ${Math.round(5 * ctaPulse)}px ${palette.accentSoft}, 0 8px 18px rgba(0, 0, 0, 0.24)`,
            scale: interpolate(
              frame,
              [2.0 * fps, 2.2 * fps, 2.48 * fps],
              [1, 1.05, 1],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 16, stiffness: 240 }),
                output: 'perceptual-scale'
              }
            )
          }}
        >
          <span>Open Existing</span>
          <ArrowUpRight size={17} strokeWidth={2.2} />
        </div>
      </Interactive.Div>
    </div>
  )
})

const ReelThreadsResilientBar = memo(function ReelThreadsResilientBar({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Reel Threads Login Wall Resilient Strip"
      style={{
        borderRadius: 18,
        padding: '18px 24px',
        backgroundColor: palette.bgSurface,
        border: `1.5px solid ${palette.borderSubtle}`,
        boxShadow: palette.shadowCard,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        opacity: interpolate(frame, [1.52 * fps, 1.9 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [1.52 * fps, 1.98 * fps],
          ['0px 16px', '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 })
          }
        )
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: palette.accentSoft,
            border: `1px solid ${palette.accentBorder}`,
            color: palette.accentText,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <AtSign size={20} strokeWidth={2} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 600,
                color: palette.textPrimary
              }}
            >
              @design_notes
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 13.5,
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: 6,
                backgroundColor: palette.accentSoft,
                color: palette.accentText
              }}
            >
              Threads
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 15.5,
              color: palette.textSecondary
            }}
          >
            Login-wall resilient cards keep handle and notes offline.
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          padding: '8px 13px',
          borderRadius: 9,
          backgroundColor: palette.bgSubtle,
          border: `1px solid ${palette.borderSubtle}`,
          fontFamily: FONT_MONO,
          fontSize: 13.5,
          fontWeight: 600,
          color: palette.accentText,
          whiteSpace: 'nowrap',
          flexShrink: 0
        }}
      >
        <ShieldCheck size={15} strokeWidth={1.8} />
        <span>403 Safe</span>
      </div>
    </Interactive.Div>
  )
})

const ReelCaptureBeat = memo(function ReelCaptureBeat({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  return (
    <VerticalCanvas
      theme={theme}
      style={{
        justifyContent: 'center',
        gap: 30
      }}
    >
      <ReelCaptureHeader theme={theme} />

      <SpotlightShell
        theme={theme}
        width={944}
        delayFrames={4}
        title="Quick Capture"
        shortcutHint="Ctrl+Shift+Space"
        statusLabel="Duplicate Guard"
        statusTone="accent"
        footerHint="Enter to save to Inbox  |  Esc to close"
        name="Reel Spotlight Quick Capture Window"
      >
        <ReelSpotlightTypingAndGuard theme={theme} />
      </SpotlightShell>

      <ReelThreadsResilientBar theme={theme} />
    </VerticalCanvas>
  )
})

/* -------------------------------------------------------------------------- */
/* Beat 3 (7.75s - 12.00s, 255f): Vault Cards, SQLite/.zip Badges, CTA        */
/* -------------------------------------------------------------------------- */

const ReelVaultHeader = memo(function ReelVaultHeader({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Reel Vault Heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 12,
        opacity: interpolate(frame, [0, 0.32 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.42 * fps], ['0px 18px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        })
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '7px 15px',
          borderRadius: 9,
          backgroundColor: palette.accentSoft,
          border: `1px solid ${palette.accentBorder}`,
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: palette.accentText
        }}
      >
        02 / LOCAL-FIRST VAULT
      </span>

      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 60,
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1.08,
          color: palette.textPrimary
        }}
      >
        <span>Triage fast. </span>
        <span style={{ color: palette.accentText }}>Own your disk.</span>
      </div>
    </Interactive.Div>
  )
})

const ReelLocalStorageBadges = memo(function ReelLocalStorageBadges({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Reel Local Storage Badges"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 18,
        opacity: interpolate(frame, [0.75 * fps, 1.15 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [0.75 * fps, 1.25 * fps],
          ['0px 18px', '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 })
          }
        )
      }}
    >
      <div
        style={{
          borderRadius: 16,
          padding: '18px 20px',
          backgroundColor: palette.bgSurface,
          border: `1.5px solid ${palette.accentBorder}`,
          boxShadow: palette.shadowCard,
          display: 'flex',
          alignItems: 'center',
          gap: 14
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: palette.accentSoft,
            border: `1px solid ${palette.accentBorder}`,
            color: palette.accentText,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <Database size={21} strokeWidth={1.8} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: palette.textPrimary
            }}
          >
            vault.db
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 15,
              color: palette.textSecondary
            }}
          >
            Local SQLite WASM
          </span>
        </div>
      </div>

      <div
        style={{
          borderRadius: 16,
          padding: '18px 20px',
          backgroundColor: palette.bgSurface,
          border: `1.5px solid ${palette.borderSubtle}`,
          boxShadow: palette.shadowCard,
          display: 'flex',
          alignItems: 'center',
          gap: 14
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: palette.accentSoft,
            border: `1px solid ${palette.accentBorder}`,
            color: palette.accentText,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <FolderArchive size={21} strokeWidth={1.8} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: palette.textPrimary
            }}
          >
            backup.zip
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 15,
              color: palette.textSecondary
            }}
          >
            One-click export
          </span>
        </div>
      </div>
    </Interactive.Div>
  )
})

const ReelClosingCtaCard = memo(function ReelClosingCtaCard({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const buttonPulse = interpolate(
    frame,
    [2.1 * fps, 2.35 * fps, 2.75 * fps],
    [0, 1, 0.35],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  return (
    <Interactive.Div
      name="Reel Windows Download CTA Card"
      style={{
        borderRadius: 24,
        padding: '28px 30px',
        backgroundColor: palette.bgSurface,
        border: `1.5px solid ${palette.accentBorder}`,
        boxShadow: palette.shadowPopup,
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
        opacity: interpolate(frame, [1.1 * fps, 1.55 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [1.1 * fps, 1.65 * fps],
          ['0px 24px', '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 190 })
          }
        ),
        scale: interpolate(frame, [1.1 * fps, 1.65 * fps], [0.95, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 190 }),
          output: 'perceptual-scale'
        })
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <AnimatedBrandMark
          size={66}
          theme={theme}
          delayFrames={66}
          showGlow={false}
          name="Reel CTA BrandMark"
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: palette.textPrimary
            }}
          >
            KlipStash
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 18,
              color: palette.textSecondary
            }}
          >
            Catch fast. Find anytime. Free portable .exe.
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: '20px 26px',
          borderRadius: 14,
          backgroundColor: palette.btnPrimaryBg,
          color: palette.btnPrimaryFg,
          fontFamily: FONT_SANS,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '-0.015em',
          boxShadow: `0 0 0 ${Math.round(6 * buttonPulse)}px ${palette.accentSoft}, ${palette.shadowCard}`,
          scale: interpolate(
            frame,
            [2.1 * fps, 2.32 * fps, 2.65 * fps],
            [1, 1.03, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 16, stiffness: 240 }),
              output: 'perceptual-scale'
            }
          )
        }}
      >
        <Download size={24} strokeWidth={2.2} />
        <span>Download for Windows</span>
      </div>

      <div
        style={{
          textAlign: 'center',
          fontFamily: FONT_MONO,
          fontSize: 16,
          color: palette.textMuted
        }}
      >
        github.com/ALIFKA-HUB/klipstash
      </div>
    </Interactive.Div>
  )
})

const ReelVaultCtaBeat = memo(function ReelVaultCtaBeat({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  return (
    <VerticalCanvas
      theme={theme}
      style={{
        justifyContent: 'center',
        gap: 24
      }}
    >
      <ReelVaultHeader theme={theme} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <VaultNoteCardMotion
          theme={theme}
          sourceLabel="GitHub"
          pinned
          highlighted
          delayFrames={10}
          markDoneAtFrame={56}
          body="Evaluate vercel/ai streaming helpers for local agent tooling and structured output."
          tags={['ai-sdk', 'research']}
          timestampLabel="Just now"
          name="Reel Vault Triage Card Primary"
        />
        <VaultNoteCardMotion
          theme={theme}
          sourceLabel="Threads"
          delayFrames={24}
          body="Pair obsidian #141416 surfaces with warm amber accents so long research sessions stay crisp."
          tags={['typography', 'studio-dark']}
          timestampLabel="2h ago"
          name="Reel Vault Triage Card Secondary"
        />
      </div>

      <ReelLocalStorageBadges theme={theme} />

      <ReelClosingCtaCard theme={theme} />
    </VerticalCanvas>
  )
})

/**
 * 9:16 Vertical Reel (1080x1920 @ 60fps, 720 frames / 12.00s) tailored for
 * Instagram Reels, YouTube Shorts, and TikTok with safe-zone framing and dark/light parity.
 */
export const KlipStashVerticalReel = memo(function KlipStashVerticalReel({
  theme = 'dark'
}: KlipStashVerticalReelProps): ReactElement {
  const palette = getRemotionTheme(theme)

  return (
    <AbsoluteFill style={{ backgroundColor: palette.bgCanvas }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="Reel Hook and Hotkey"
          durationInFrames={SOCIAL_BEAT_DURATIONS.hookHotkey}
        >
          <ReelHookBeat theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: SOCIAL_TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Reel Smart Capture and Duplicate Guard"
          durationInFrames={SOCIAL_BEAT_DURATIONS.captureGuard}
        >
          <ReelCaptureBeat theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: SOCIAL_TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Reel Local Vault and Download CTA"
          durationInFrames={SOCIAL_BEAT_DURATIONS.vaultCta}
        >
          <ReelVaultCtaBeat theme={theme} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  )
})
