import { memo, type ReactElement } from 'react'
import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { slide } from '@remotion/transitions/slide'
import {
  AlertTriangle,
  ArrowUpRight,
  Database,
  Download,
  FolderArchive,
  GitBranch,
  Hash,
  PackageCheck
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
  ThreadsSmartCardMotion,
  VaultNoteCardMotion
} from '../primitives/SmartCardMotion'
import { SpotlightShell } from '../primitives/SpotlightShell'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'
import {
  SOCIAL_BEAT_DURATIONS,
  SOCIAL_TRANSITION_FRAMES
} from './socialTimeline'
import { VerticalCanvas } from './VerticalCanvas'

export type KlipStashSquareCutProps = {
  readonly theme?: Theme
}

const HOTKEY_CHORD: readonly string[] = ['Ctrl', 'Shift', 'Space']
const SQUARE_URL_SEGMENT = 'github.com/vercel/ai'
const SQUARE_TAG_SEGMENT = ' #ai-sdk'
const SQUARE_TYPED_INPUT = `${SQUARE_URL_SEGMENT}${SQUARE_TAG_SEGMENT}`

/* -------------------------------------------------------------------------- */
/* Beat 1 (0.00s - 3.75s, 225f): Brand Mark, Square Display Type, and Hotkey  */
/* -------------------------------------------------------------------------- */

const SquareHookContent = memo(function SquareHookContent({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const specs: readonly string[] = [
    'Global Hotkey',
    'Offline SQLite',
    'Zero Cloud'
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
        gap: 32
      }}
    >
      {/* Brand lockup row */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}>
        <AnimatedBrandMark
          size={84}
          theme={theme}
          showGlow
          name="Square KlipStash BrandMark"
        />
        <Interactive.Div
          name="Square Brand Wordmark"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 4,
            opacity: interpolate(frame, [0.14 * fps, 0.48 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }),
            translate: interpolate(
              frame,
              [0.14 * fps, 0.56 * fps],
              ['-12px 0px', '0px 0px'],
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
              lineHeight: 1.08,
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
            Local-First Windows Vault
          </span>
        </Interactive.Div>
      </div>

      {/* Large readable 1:1 headline */}
      <Interactive.Div
        name="Square Hero Headline"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          opacity: interpolate(frame, [0.26 * fps, 0.66 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.26 * fps, 0.76 * fps],
            ['0px 24px', '0px 0px'],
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
            fontSize: 80,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: palette.textPrimary
          }}
        >
          Catch fast.
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 80,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            paddingBottom: 4,
            color: palette.accentText
          }}
        >
          Find anytime.
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Square Hero Subtitle"
        style={{
          fontFamily: FONT_SANS,
          fontSize: 25,
          fontWeight: 400,
          lineHeight: 1.44,
          maxWidth: 740,
          color: palette.textSecondary,
          opacity: interpolate(frame, [0.48 * fps, 0.86 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.48 * fps, 0.94 * fps],
            ['0px 14px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        Save GitHub repos, Threads posts, and screenshots with one Windows hotkey.
      </Interactive.Div>

      {/* Tactile keycap tray */}
      <Interactive.Div
        name="Square Hotkey Tray"
        style={{
          padding: '24px 34px',
          borderRadius: 22,
          backgroundColor: palette.bgSurface,
          border: `1.5px solid ${palette.borderStrong}`,
          boxShadow: palette.shadowCard,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: interpolate(frame, [0.6 * fps, 0.96 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0.6 * fps, 1.06 * fps], [0.94, 1], {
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
          name="Square Global Hotkey Chord"
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 15.5,
            fontWeight: 500,
            color: palette.textMuted
          }}
        >
          Trigger Spotlight Quick Capture anywhere
        </span>
      </Interactive.Div>

      {/* Compact spec strip */}
      <Interactive.Div
        name="Square Spec Strip"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          padding: '10px 22px',
          borderRadius: 12,
          backgroundColor: palette.bgSurface,
          border: `1px solid ${palette.borderSubtle}`,
          fontFamily: FONT_MONO,
          fontSize: 15.5,
          color: palette.textSecondary,
          opacity: interpolate(frame, [1.18 * fps, 1.62 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          })
        }}
      >
        {specs.map((label, index) => (
          <div
            key={label}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}
          >
            <span>{label}</span>
            {index < specs.length - 1 ? (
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
    </div>
  )
})

const SquareHookBeat = memo(function SquareHookBeat({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  return (
    <VerticalCanvas theme={theme}>
      <SquareHookContent theme={theme} />
    </VerticalCanvas>
  )
})

/* -------------------------------------------------------------------------- */
/* Beat 2 (3.50s - 8.00s, 270f): GitHub + Threads Fallback + Duplicate Guard  */
/* Preview still --frame=340 lands at local frame 130 (2.17s into Beat 2).    */
/* -------------------------------------------------------------------------- */

const SquareCaptureHeader = memo(function SquareCaptureHeader({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Square Capture Heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        opacity: interpolate(frame, [0, 0.32 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.42 * fps], ['0px 16px', '0px 0px'], {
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
          padding: '6px 13px',
          borderRadius: 8,
          backgroundColor: palette.accentSoft,
          border: `1px solid ${palette.accentBorder}`,
          fontFamily: FONT_MONO,
          fontSize: 14.5,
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
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1.08,
          color: palette.textPrimary
        }}
      >
        <span>Smart cards. </span>
        <span style={{ color: palette.accentText }}>Zero duplicates.</span>
      </div>
    </Interactive.Div>
  )
})

const SquareSpotlightBody = memo(function SquareSpotlightBody({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const charCount = Math.floor(
    interpolate(frame, [0.15 * fps, 0.92 * fps], [0, SQUARE_TYPED_INPUT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    })
  )

  const typedUrl = SQUARE_TYPED_INPUT.slice(
    0,
    Math.min(charCount, SQUARE_URL_SEGMENT.length)
  )
  const typedTag =
    charCount > SQUARE_URL_SEGMENT.length
      ? SQUARE_TYPED_INPUT.slice(SQUARE_URL_SEGMENT.length, charCount)
      : ''

  const caretVisible = frame < 1.32 * fps && Math.floor(frame / 14) % 2 === 0

  const inputBorderColor = interpolateColors(
    frame,
    [0.12 * fps, 0.45 * fps, 1.35 * fps],
    [palette.borderSubtle, palette.accentBorder, palette.accent]
  )

  const guardBorderColor = interpolateColors(
    frame,
    [1.18 * fps, 1.65 * fps, 2.2 * fps],
    [palette.borderStrong, palette.accent, palette.accentBright]
  )

  const ctaPulse = interpolate(
    frame,
    [2.0 * fps, 2.2 * fps, 2.52 * fps],
    [0, 1, 0.4],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Live typed capture bar with inline detected pills */}
      <div
        style={{
          minHeight: 64,
          borderRadius: 13,
          padding: '13px 18px',
          backgroundColor: palette.bgCanvas,
          border: `1.5px solid ${inputBorderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            minWidth: 0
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
              height: 25,
              marginLeft: 4,
              borderRadius: 2,
              backgroundColor: palette.accent,
              opacity: caretVisible ? 1 : 0
            }}
          />
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 7,
              backgroundColor: palette.bgSubtle,
              border: `1px solid ${palette.borderStrong}`,
              color: palette.textPrimary,
              fontFamily: FONT_SANS,
              fontSize: 13.5,
              fontWeight: 600,
              opacity: interpolate(frame, [0.55 * fps, 0.82 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              })
            }}
          >
            <GitBranch size={13} strokeWidth={1.8} color={palette.accentText} />
            <span>GitHub</span>
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '5px 10px',
              borderRadius: 7,
              backgroundColor: palette.accentSoft,
              border: `1px solid ${palette.accentBorder}`,
              color: palette.accentText,
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 600,
              opacity: interpolate(frame, [0.76 * fps, 1.02 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              })
            }}
          >
            <Hash size={12} strokeWidth={1.8} />
            <span>ai-sdk</span>
          </span>
        </div>
      </div>

      {/* Equal-height side-by-side GitHub + Threads login-wall resilient cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16,
          alignItems: 'stretch'
        }}
      >
        <GitHubSmartCardMotion
          theme={theme}
          ownerRepo="vercel/ai"
          description="The AI Toolkit for TypeScript. Build AI apps with React, Svelte, and Vue."
          stars="14.8k"
          language="TypeScript"
          languageColor="#3178C6"
          delayFrames={40}
          name="Square GitHub Smart Card"
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        />

        <ThreadsSmartCardMotion
          theme={theme}
          handle="@design_notes"
          domain="threads.net"
          statusNote="Login-wall resilient"
          excerpt="Pair obsidian surfaces with warm amber so dark mode never glares."
          delayFrames={54}
          name="Square Threads Login Wall Card"
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        />
      </div>

      {/* Amber Duplicate Link Guard strip */}
      <Interactive.Div
        name="Square Duplicate Link Guard Banner"
        style={{
          borderRadius: 14,
          padding: '16px 20px',
          backgroundColor: palette.accentSoft,
          border: `1.5px solid ${guardBorderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          opacity: interpolate(frame, [1.18 * fps, 1.54 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [1.18 * fps, 1.64 * fps],
            ['0px 16px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 185 })
            }
          ),
          scale: interpolate(frame, [1.18 * fps, 1.64 * fps], [0.96, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 185 }),
            output: 'perceptual-scale'
          })
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              fontFamily: FONT_SANS,
              fontSize: 18.5,
              fontWeight: 700,
              color: palette.textPrimary
            }}
          >
            <AlertTriangle size={18} strokeWidth={2} color={palette.accent} />
            <span>Already saved 2d ago</span>
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              color: palette.textSecondary
            }}
          >
            Normalized match on github.com/vercel/ai
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '11px 18px',
            borderRadius: 10,
            backgroundColor: palette.btnPrimaryBg,
            color: palette.btnPrimaryFg,
            fontFamily: FONT_SANS,
            fontSize: 15.5,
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
          <ArrowUpRight size={16} strokeWidth={2.2} />
        </div>
      </Interactive.Div>
    </div>
  )
})

const SquareCaptureBeat = memo(function SquareCaptureBeat({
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
      <SquareCaptureHeader theme={theme} />

      <SpotlightShell
        theme={theme}
        width={952}
        delayFrames={4}
        title="Quick Capture"
        shortcutHint="Ctrl+Shift+Space"
        statusLabel="Auto-Enrich + Guard"
        statusTone="accent"
        footerHint="UTM params stripped automatically  |  Esc to close"
        name="Square Spotlight Quick Capture Window"
      >
        <SquareSpotlightBody theme={theme} />
      </SpotlightShell>
    </VerticalCanvas>
  )
})

/* -------------------------------------------------------------------------- */
/* Beat 3 (7.75s - 12.00s, 255f): Local Vault Triage and Windows Outro        */
/* -------------------------------------------------------------------------- */

const SquareVaultHeader = memo(function SquareVaultHeader({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Square Vault Heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        opacity: interpolate(frame, [0, 0.32 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.42 * fps], ['0px 16px', '0px 0px'], {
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
          padding: '6px 13px',
          borderRadius: 8,
          backgroundColor: palette.accentSoft,
          border: `1px solid ${palette.accentBorder}`,
          fontFamily: FONT_MONO,
          fontSize: 14.5,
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
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1.08,
          color: palette.textPrimary
        }}
      >
        <span>Triage fast. </span>
        <span style={{ color: palette.accentText }}>Own every byte.</span>
      </div>
    </Interactive.Div>
  )
})

const SquareLocalPillars = memo(function SquareLocalPillars({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const items = [
    {
      badge: 'vault.db',
      label: 'SQLite WASM',
      icon: <Database size={18} strokeWidth={1.8} />,
      accent: true
    },
    {
      badge: 'backup.zip',
      label: '1-Click Backup',
      icon: <FolderArchive size={18} strokeWidth={1.8} />,
      accent: false
    },
    {
      badge: 'Portable .exe',
      label: 'Zero Accounts',
      icon: <PackageCheck size={18} strokeWidth={1.8} />,
      accent: true
    }
  ]

  return (
    <Interactive.Div
      name="Square Local Architecture Row"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 14,
        opacity: interpolate(frame, [0.68 * fps, 1.08 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [0.68 * fps, 1.18 * fps],
          ['0px 16px', '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 })
          }
        )
      }}
    >
      {items.map((item) => (
        <div
          key={item.badge}
          style={{
            borderRadius: 14,
            padding: '15px 16px',
            backgroundColor: palette.bgSurface,
            border: `1.5px solid ${item.accent ? palette.accentBorder : palette.borderSubtle}`,
            boxShadow: palette.shadowCard,
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              backgroundColor: palette.accentSoft,
              border: `1px solid ${palette.accentBorder}`,
              color: palette.accentText,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {item.icon}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 15.5,
                fontWeight: 700,
                color: palette.textPrimary,
                whiteSpace: 'nowrap'
              }}
            >
              {item.badge}
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 13.5,
                color: palette.textSecondary,
                whiteSpace: 'nowrap'
              }}
            >
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </Interactive.Div>
  )
})

const SquareClosingCtaBar = memo(function SquareClosingCtaBar({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const ctaPulse = interpolate(
    frame,
    [2.05 * fps, 2.3 * fps, 2.68 * fps],
    [0, 1, 0.35],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  return (
    <Interactive.Div
      name="Square Windows Download CTA Bar"
      style={{
        borderRadius: 20,
        padding: '22px 26px',
        backgroundColor: palette.bgSurface,
        border: `1.5px solid ${palette.accentBorder}`,
        boxShadow: palette.shadowPopup,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 20,
        opacity: interpolate(frame, [1.02 * fps, 1.45 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [1.02 * fps, 1.56 * fps],
          ['0px 22px', '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 190 })
          }
        ),
        scale: interpolate(frame, [1.02 * fps, 1.56 * fps], [0.96, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 190 }),
          output: 'perceptual-scale'
        })
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
        <AnimatedBrandMark
          size={60}
          theme={theme}
          delayFrames={60}
          showGlow={false}
          name="Square CTA BrandMark"
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: '-0.025em',
                color: palette.textPrimary
              }}
            >
              KlipStash
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 600,
                color: palette.accentText
              }}
            >
              Catch fast. Find anytime.
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              color: palette.textMuted
            }}
          >
            github.com/ALIFKA-HUB/klipstash
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '15px 22px',
          borderRadius: 12,
          backgroundColor: palette.btnPrimaryBg,
          color: palette.btnPrimaryFg,
          fontFamily: FONT_SANS,
          fontSize: 19,
          fontWeight: 700,
          whiteSpace: 'nowrap',
          flexShrink: 0,
          boxShadow: `0 0 0 ${Math.round(5 * ctaPulse)}px ${palette.accentSoft}, ${palette.shadowCard}`,
          scale: interpolate(
            frame,
            [2.05 * fps, 2.28 * fps, 2.62 * fps],
            [1, 1.04, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 16, stiffness: 240 }),
              output: 'perceptual-scale'
            }
          )
        }}
      >
        <Download size={20} strokeWidth={2.2} />
        <span>Download for Windows</span>
      </div>
    </Interactive.Div>
  )
})

const SquareVaultCtaBeat = memo(function SquareVaultCtaBeat({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  return (
    <VerticalCanvas
      theme={theme}
      style={{
        justifyContent: 'center',
        gap: 22
      }}
    >
      <SquareVaultHeader theme={theme} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 18,
          alignItems: 'stretch'
        }}
      >
        <VaultNoteCardMotion
          theme={theme}
          sourceLabel="GitHub"
          pinned
          highlighted
          delayFrames={10}
          markDoneAtFrame={54}
          body="Evaluate vercel/ai streaming helpers for local agent tooling."
          tags={['ai-sdk', 'research']}
          timestampLabel="Just now"
          name="Square Vault Triage Card Primary"
          style={{
            height: '100%',
            justifyContent: 'space-between'
          }}
        />

        <VaultNoteCardMotion
          theme={theme}
          sourceLabel="Threads"
          delayFrames={22}
          body="Pair obsidian surfaces with warm amber accents so dark mode stays calm."
          tags={['typography', 'studio']}
          timestampLabel="2h ago"
          name="Square Vault Triage Card Secondary"
          style={{
            height: '100%',
            justifyContent: 'space-between'
          }}
        />
      </div>

      <SquareLocalPillars theme={theme} />

      <SquareClosingCtaBar theme={theme} />
    </VerticalCanvas>
  )
})

/**
 * 1:1 Square Launch Cut (1080x1080 @ 60fps, 720 frames / 12.00s) tailored for
 * Threads, X, and LinkedIn timeline cards with equal-height smart cards and dark/light parity.
 */
export const KlipStashSquareCut = memo(function KlipStashSquareCut({
  theme = 'dark'
}: KlipStashSquareCutProps): ReactElement {
  const palette = getRemotionTheme(theme)

  return (
    <AbsoluteFill style={{ backgroundColor: palette.bgCanvas }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="Square Hook and Hotkey"
          durationInFrames={SOCIAL_BEAT_DURATIONS.hookHotkey}
        >
          <SquareHookBeat theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: SOCIAL_TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Square Smart Capture and Duplicate Guard"
          durationInFrames={SOCIAL_BEAT_DURATIONS.captureGuard}
        >
          <SquareCaptureBeat theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: SOCIAL_TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Square Local Vault and Download CTA"
          durationInFrames={SOCIAL_BEAT_DURATIONS.vaultCta}
        >
          <SquareVaultCtaBeat theme={theme} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  )
})
