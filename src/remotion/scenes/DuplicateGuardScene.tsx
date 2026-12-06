import { memo, type ReactElement } from 'react'
import { AlertTriangle, ArrowUpRight, Link2, ShieldCheck } from 'lucide-react'
import {
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { ThreadsSmartCardMotion } from '../primitives/SmartCardMotion'
import { SpotlightShell } from '../primitives/SpotlightShell'
import { StudioCanvas } from '../primitives/StudioCanvas'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

export type DuplicateGuardSceneProps = {
  readonly theme: Theme
}

const DuplicateGuardHeader = memo(function DuplicateGuardHeader({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Duplicate Guard Scene Heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.45 * fps], ['0px 18px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        })
      }}
    >
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: '-0.03em',
          lineHeight: 1.12,
          paddingBottom: 4,
          color: palette.textPrimary
        }}
      >
        Resilient cards. Zero duplicate clutter.
      </div>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 20.5,
          lineHeight: 1.45,
          color: palette.textSecondary,
          maxWidth: 920
        }}
      >
        Social posts stay readable behind login walls, while normalized URL matching catches duplicates before you save twice.
      </div>
    </Interactive.Div>
  )
})

const ThreadsFallbackPanel = memo(function ThreadsFallbackPanel({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Threads Resilient Card Panel"
      style={{
        borderRadius: 20,
        padding: 28,
        backgroundColor: palette.bgSurface,
        border: `1.5px solid ${palette.borderSubtle}`,
        boxShadow: palette.shadowCard,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        opacity: interpolate(frame, [0.12 * fps, 0.48 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [0.12 * fps, 0.58 * fps],
          ['-22px 0px', '0px 0px'],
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 18,
            fontWeight: 600,
            color: palette.textPrimary
          }}
        >
          <ShieldCheck size={19} strokeWidth={1.75} color={palette.accentText} />
          <span>Login-wall resilient capture</span>
        </div>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            padding: '4px 10px',
            borderRadius: 7,
            backgroundColor: palette.bgSubtle,
            border: `1px solid ${palette.borderSubtle}`,
            color: palette.textSecondary
          }}
        >
          Offline safe
        </span>
      </div>

      {/* Pasted user quote paired with social link */}
      <div
        style={{
          padding: '16px 20px',
          borderRadius: 12,
          backgroundColor: palette.bgCanvas,
          border: `1px solid ${palette.borderSubtle}`,
          borderLeft: `3.5px solid ${palette.accent}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          opacity: interpolate(frame, [0.28 * fps, 0.62 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          })
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 17.5,
            lineHeight: 1.54,
            color: palette.textPrimary
          }}
        >
          &ldquo;Pair obsidian #141416 surfaces with warm amber accents so long reading sessions never bloom or glare.&rdquo;
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {['typography', 'studio-dark'].map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                padding: '3px 9px',
                borderRadius: 6,
                backgroundColor: palette.bgSubtle,
                color: palette.accentText
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <ThreadsSmartCardMotion
        theme={theme}
        handle="@design_notes"
        domain="threads.net"
        statusNote="Login-wall resilient local card"
        delayFrames={24}
        name="Threads Design Notes Card"
      />

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          color: palette.textMuted,
          lineHeight: 1.45
        }}
      >
        Handle, domain, and pasted quote stay searchable even when social crawlers return 403.
      </div>
    </Interactive.Div>
  )
})

const DuplicateGuardInteractiveBody = memo(function DuplicateGuardInteractiveBody({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const highlightPulse = interpolate(
    frame,
    [2.15 * fps, 2.38 * fps, 2.68 * fps],
    [0, 1, 0.35],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  const bannerBorder = interpolateColors(
    frame,
    [1.1 * fps, 1.5 * fps, 2.35 * fps],
    [palette.borderStrong, palette.accent, palette.accentBright]
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Re-pasted URL with UTM query string */}
      <div
        style={{
          borderRadius: 12,
          padding: '16px 20px',
          backgroundColor: palette.bgCanvas,
          border: `1.5px solid ${palette.accentBorder}`,
          fontFamily: FONT_MONO,
          fontSize: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12
        }}
      >
        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          <span style={{ color: palette.textPrimary }}>https://github.com/vercel/ai</span>
          <span style={{ color: palette.textMuted }}>?utm_source=x</span>
        </div>
        <span
          style={{
            fontSize: 12.5,
            padding: '4px 9px',
            borderRadius: 6,
            backgroundColor: palette.bgSubtle,
            color: palette.textSecondary,
            flexShrink: 0
          }}
        >
          Pasted
        </span>
      </div>

      {/* Normalized URL strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: FONT_MONO,
          fontSize: 13.5,
          color: palette.textSecondary,
          opacity: interpolate(frame, [0.82 * fps, 1.12 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.82 * fps, 1.18 * fps],
            ['0px 8px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        <Link2 size={15} strokeWidth={1.75} color={palette.accentText} />
        <span>Normalized key:</span>
        <span
          style={{
            padding: '3px 9px',
            borderRadius: 6,
            backgroundColor: palette.bgSubtle,
            color: palette.textPrimary
          }}
        >
          github.com/vercel/ai
        </span>
      </div>

      {/* Live Amber Duplicate Link Guard Banner */}
      <Interactive.Div
        name="Duplicate Link Guard Banner"
        style={{
          borderRadius: 14,
          padding: '20px 22px',
          backgroundColor: palette.accentSoft,
          border: `1.5px solid ${bannerBorder}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: interpolate(frame, [1.05 * fps, 1.42 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [1.05 * fps, 1.55 * fps],
            ['0px 18px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 180 })
            }
          ),
          scale: interpolate(frame, [1.05 * fps, 1.55 * fps], [0.95, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 180 }),
            output: 'perceptual-scale'
          })
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 17,
              fontWeight: 700,
              color: palette.textPrimary
            }}
          >
            <AlertTriangle size={19} strokeWidth={1.9} color={palette.accent} />
            <span>Already saved 3d ago</span>
          </div>

          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              fontWeight: 600,
              padding: '4px 10px',
              borderRadius: 7,
              backgroundColor: palette.bgSurface,
              border: `1px solid ${palette.accentBorder}`,
              color: palette.accentText
            }}
          >
            Duplicate Guard
          </span>
        </div>

        <div
          style={{
            padding: '12px 15px',
            borderRadius: 10,
            backgroundColor: palette.bgSurface,
            border: `1px solid ${palette.borderSubtle}`,
            fontSize: 15,
            lineHeight: 1.48,
            color: palette.textSecondary
          }}
        >
          Existing note in Inbox: &ldquo;Evaluate vercel/ai streaming helpers for local agent tooling #ai-sdk&rdquo;
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 18px',
              borderRadius: 9,
              backgroundColor: palette.btnPrimaryBg,
              color: palette.btnPrimaryFg,
              fontSize: 15,
              fontWeight: 700,
              boxShadow: `0 0 0 ${Math.round(5 * highlightPulse)}px ${palette.accentSoft}, 0 8px 20px rgba(0, 0, 0, 0.22)`,
              scale: interpolate(
                frame,
                [2.15 * fps, 2.34 * fps, 2.6 * fps],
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
            <ArrowUpRight size={16} strokeWidth={2} />
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '10px 16px',
              borderRadius: 9,
              backgroundColor: palette.bgSurface,
              border: `1px solid ${palette.borderStrong}`,
              color: palette.textSecondary,
              fontSize: 15,
              fontWeight: 500
            }}
          >
            Save Anyway
          </div>
        </div>
      </Interactive.Div>
    </div>
  )
})

/**
 * Scene 3 (216f): Two-part showcase pairing login-wall resilient Threads @design_notes card
 * with live amber Duplicate Link Guard banner (`Already saved 3d ago`) and `Open Existing` CTA.
 */
export const DuplicateGuardScene = memo(function DuplicateGuardScene({
  theme
}: DuplicateGuardSceneProps): ReactElement {
  return (
    <StudioCanvas
      theme={theme}
      padding={72}
      style={{
        justifyContent: 'center',
        gap: 32
      }}
    >
      <DuplicateGuardHeader theme={theme} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.94fr 1.06fr',
          gap: 36,
          alignItems: 'stretch'
        }}
      >
        <ThreadsFallbackPanel theme={theme} />

        <SpotlightShell
          theme={theme}
          width={920}
          delayFrames={16}
          title="Quick Capture"
          shortcutHint="Ctrl+V"
          statusLabel="1 Match Found"
          statusTone="accent"
          footerHint="UTM parameters stripped automatically  |  Esc to dismiss"
          name="Duplicate Guard Spotlight Window"
          style={{ alignSelf: 'center' }}
        >
          <DuplicateGuardInteractiveBody theme={theme} />
        </SpotlightShell>
      </div>
    </StudioCanvas>
  )
})
