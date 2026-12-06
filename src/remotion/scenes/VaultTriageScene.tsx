import { memo, type ReactElement } from 'react'
import {
  Check,
  CheckCircle2,
  FolderOpen,
  Inbox,
  Layers,
  Pin,
  Search,
  Sparkles,
  X
} from 'lucide-react'
import {
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import {
  GitHubSmartCardMotion,
  ThreadsSmartCardMotion,
  VaultNoteCardMotion
} from '../primitives/SmartCardMotion'
import { StudioCanvas } from '../primitives/StudioCanvas'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

export type VaultTriageSceneProps = {
  readonly theme: Theme
}

const TRIAGE_MARK_DONE_FRAME = 152

interface AnimatedCounterProps {
  readonly from: number
  readonly to: number
  readonly progress: number
  readonly color: string
}

const AnimatedCounter = memo(function AnimatedCounter({
  from,
  to,
  progress,
  color
}: AnimatedCounterProps): ReactElement {
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 22,
        height: 22,
        overflow: 'hidden',
        fontFamily: FONT_MONO,
        fontSize: 13.5,
        fontWeight: 600,
        color
      }}
    >
      <span
        style={{
          position: 'absolute',
          opacity: interpolate(progress, [0, 0.55], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          }),
          translate: interpolate(progress, [0, 0.7], ['0px 0px', '0px -12px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
        }}
      >
        {from}
      </span>
      <span
        style={{
          position: 'absolute',
          opacity: interpolate(progress, [0.4, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          }),
          translate: interpolate(progress, [0.3, 1], ['0px 12px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
        }}
      >
        {to}
      </span>
    </span>
  )
})

const VaultLeftRail = memo(function VaultLeftRail({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const doneProgress = interpolate(
    frame,
    [TRIAGE_MARK_DONE_FRAME, TRIAGE_MARK_DONE_FRAME + 0.34 * fps],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  const doneRowBg = interpolateColors(
    doneProgress,
    [0, 0.5, 1],
    ['rgba(0, 0, 0, 0)', palette.doneBg, 'rgba(0, 0, 0, 0)']
  )

  const doneCountColor = interpolateColors(
    doneProgress,
    [0, 1],
    [palette.textMuted, palette.doneText]
  )

  const sources: readonly string[] = ['GitHub', 'Threads', 'YouTube']
  const tags: readonly string[] = ['#ai-sdk', '#studio-dark', '#sqlite']

  return (
    <div
      style={{
        width: 210,
        flexShrink: 0,
        boxSizing: 'border-box',
        backgroundColor: palette.bgSurface,
        borderRight: `1px solid ${palette.borderSubtle}`,
        padding: '20px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 24
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderRadius: 10,
            backgroundColor: palette.accentSoft,
            border: `1px solid ${palette.accentBorder}`,
            color: palette.accentText,
            fontSize: 15,
            fontWeight: 600
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <Inbox size={15} strokeWidth={1.75} />
            <span>Inbox</span>
          </span>
          <AnimatedCounter
            from={3}
            to={2}
            progress={doneProgress}
            color={palette.accentText}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderRadius: 10,
            color: palette.textSecondary,
            fontSize: 15,
            fontWeight: 500
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <Layers size={15} strokeWidth={1.75} />
            <span>All Notes</span>
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: palette.textMuted }}>
            4
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderRadius: 10,
            backgroundColor: doneRowBg,
            color: palette.textSecondary,
            fontSize: 15,
            fontWeight: 500
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <CheckCircle2 size={15} strokeWidth={1.75} color={doneCountColor} />
            <span>Done</span>
          </span>
          <AnimatedCounter
            from={1}
            to={2}
            progress={doneProgress}
            color={doneCountColor}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderRadius: 10,
            color: palette.textSecondary,
            fontSize: 15,
            fontWeight: 500
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <Pin size={15} strokeWidth={1.75} />
            <span>Pinned</span>
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: palette.textMuted }}>
            1
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 8 }}>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            color: palette.textMuted
          }}
        >
          Sources
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {sources.map((src) => (
            <div
              key={src}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                color: palette.textSecondary
              }}
            >
              <FolderOpen size={13} strokeWidth={1.75} color={palette.textMuted} />
              <span>{src}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 8 }}>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            color: palette.textMuted
          }}
        >
          Tags
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                padding: '4px 8px',
                borderRadius: 6,
                backgroundColor: palette.bgSubtle,
                color: palette.accentText
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
})

const AdaptiveMasonryWorkspace = memo(function AdaptiveMasonryWorkspace({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const drawerProgress = interpolate(frame, [0.95 * fps, 1.55 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.spring({ damping: 200 })
  })

  const doneProgress = interpolate(
    frame,
    [TRIAGE_MARK_DONE_FRAME, TRIAGE_MARK_DONE_FRAME + 0.34 * fps],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1)
    }
  )

  /* 3-col -> 2-col card geometry inside 1598px workspace (1550px inner width -> 1070px with 480px drawer) */
  const cardWidth = Math.round(interpolate(drawerProgress, [0, 1], [496, 514]))
  const col1X = Math.round(interpolate(drawerProgress, [0, 1], [518, 536]))
  const col2ToCol0X = Math.round(interpolate(drawerProgress, [0, 1], [1036, 0]))
  const col2ToCol0Y = Math.round(interpolate(drawerProgress, [0, 1], [0, 412]))
  const card4Y = Math.round(interpolate(drawerProgress, [0, 1], [372, 392]))

  const drawerButtonBg = interpolateColors(
    doneProgress,
    [0, 1],
    [palette.btnPrimaryBg, palette.doneBg]
  )
  const drawerButtonBorder = interpolateColors(
    doneProgress,
    [0, 1],
    [palette.btnPrimaryBg, palette.doneBorder]
  )
  const drawerButtonColor = interpolateColors(
    doneProgress,
    [0, 1],
    [palette.btnPrimaryFg, palette.doneText]
  )

  return (
    <div
      style={{
        position: 'relative',
        flex: 1,
        overflow: 'hidden',
        padding: 24,
        boxSizing: 'border-box'
      }}
    >
      {/* Adaptive Masonry Grid Layer (3 columns -> 2 columns as 480px drawer glides in) */}
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {/* Card 1: Primary Selected Card (Col 0 Row 0, transitions Inbox -> Done at frame 152) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: cardWidth,
            translate: '0px 0px'
          }}
        >
          <VaultNoteCardMotion
            theme={theme}
            body="Evaluate vercel/ai streaming helpers for local agent capture workflows."
            tags={['ai-sdk', 'typescript']}
            timestampLabel="3d ago"
            sourceLabel="GitHub"
            pinned
            highlighted
            delayFrames={6}
            markDoneAtFrame={TRIAGE_MARK_DONE_FRAME - 6}
            name="Vault Card 1 Vercel AI"
          >
            <GitHubSmartCardMotion
              theme={theme}
              ownerRepo="vercel/ai"
              description="The AI Toolkit for TypeScript. Build AI-powered applications with React and Svelte."
              stars="14.8k"
              language="TypeScript"
              languageColor="#3178C6"
              delayFrames={10}
              name="Vault Nested GitHub Card"
            />
          </VaultNoteCardMotion>
        </div>

        {/* Card 2: Threads Research Card (Col 1 Row 0) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: cardWidth,
            translate: `${col1X}px 0px`
          }}
        >
          <VaultNoteCardMotion
            theme={theme}
            body="Anti-halation dark surface calibration notes for late-night reading."
            tags={['studio-dark', 'typography']}
            timestampLabel="5h ago"
            sourceLabel="Threads"
            delayFrames={14}
            name="Vault Card 2 Threads"
          >
            <ThreadsSmartCardMotion
              theme={theme}
              handle="@design_notes"
              domain="threads.net"
              statusNote="Login-wall resilient local card"
              delayFrames={18}
              name="Vault Nested Threads Card"
            />
          </VaultNoteCardMotion>
        </div>

        {/* Card 3: Reflows smoothly from Col 2 Row 0 -> Col 0 Row 1 when 480px drawer opens */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: cardWidth,
            translate: `${col2ToCol0X}px ${col2ToCol0Y}px`
          }}
        >
          <VaultNoteCardMotion
            theme={theme}
            body="SQLite FTS5 prefix indexing keeps instant search responsive across thousands of local clips."
            tags={['sqlite', 'fts5']}
            timestampLabel="1d ago"
            sourceLabel="Web"
            delayFrames={20}
            name="Vault Card 3 SQLite FTS5"
          />
        </div>

        {/* Card 4: Col 1 Row 1 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: cardWidth,
            translate: `${col1X}px ${card4Y}px`
          }}
        >
          <VaultNoteCardMotion
            theme={theme}
            body="Portable zip export bundles vault.db and attachments/ into one verifiable archive."
            tags={['backup', 'portable']}
            timestampLabel="2d ago"
            sourceLabel="YouTube"
            delayFrames={24}
            name="Vault Card 4 Portable Backup"
          />
        </div>
      </div>

      {/* 480px Slide-Over Detail Drawer */}
      <Interactive.Div
        name="480px Slide-Over Detail Drawer"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: 480,
          boxSizing: 'border-box',
          backgroundColor: palette.bgSurface,
          borderLeft: `1.5px solid ${palette.borderStrong}`,
          boxShadow:
            theme === 'dark'
              ? '-24px 0 64px rgba(0, 0, 0, 0.52)'
              : '-18px 0 44px rgba(35, 34, 32, 0.12)',
          padding: 28,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 20,
          translate: interpolate(
            frame,
            [0.95 * fps, 1.55 * fps],
            ['500px 0px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          ),
          opacity: interpolate(frame, [0.95 * fps, 1.28 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          })
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 14,
              borderBottom: `1px solid ${palette.borderSubtle}`
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
              <Sparkles size={16} strokeWidth={1.75} color={palette.accentText} />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 600,
                  color: palette.textPrimary
                }}
              >
                Note Detail
              </span>
            </div>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                backgroundColor: palette.bgSubtle,
                border: `1px solid ${palette.borderSubtle}`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: palette.textSecondary
              }}
            >
              <X size={15} strokeWidth={1.75} />
            </div>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 18,
              lineHeight: 1.55,
              fontWeight: 500,
              color: palette.textPrimary
            }}
          >
            Evaluate vercel/ai streaming helpers for local agent capture workflows. Verify zero-latency preview parsing on Windows.
          </p>

          <GitHubSmartCardMotion
            theme={theme}
            ownerRepo="vercel/ai"
            description="The AI Toolkit for TypeScript. Build AI-powered applications with React, Svelte, Vue, and Solid."
            stars="14.8k"
            language="TypeScript"
            languageColor="#3178C6"
            delayFrames={72}
            name="Drawer Embedded GitHub Card"
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              padding: 14,
              borderRadius: 12,
              backgroundColor: palette.bgCanvas,
              border: `1px solid ${palette.borderSubtle}`,
              fontFamily: FONT_MONO,
              fontSize: 13
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ color: palette.textMuted }}>Storage</span>
              <span style={{ color: palette.textPrimary }}>vault.db (FTS5)</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ color: palette.textMuted }}>Captured</span>
              <span style={{ color: palette.textPrimary }}>3d ago</span>
            </div>
          </div>
        </div>

        {/* Bottom Triage CTA */}
        <div
          style={{
            paddingTop: 16,
            borderTop: `1px solid ${palette.borderSubtle}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              color: palette.textMuted
            }}
          >
            Grid stays visible
          </span>

          <div
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 44,
              minWidth: 168,
              paddingLeft: 20,
              paddingRight: 20,
              borderRadius: 10,
              backgroundColor: drawerButtonBg,
              border: `1.5px solid ${drawerButtonBorder}`,
              color: drawerButtonColor,
              fontSize: 15,
              fontWeight: 700,
              overflow: 'hidden',
              scale: interpolate(
                frame,
                [
                  TRIAGE_MARK_DONE_FRAME - 6,
                  TRIAGE_MARK_DONE_FRAME + 2,
                  TRIAGE_MARK_DONE_FRAME + 16
                ],
                [1, 0.94, 1],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.spring({ damping: 16, stiffness: 250 }),
                  output: 'perceptual-scale'
                }
              )
            }}
          >
            <span
              style={{
                position: 'absolute',
                inset: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                opacity: interpolate(doneProgress, [0, 0.5], [1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp'
                })
              }}
            >
              <span>Mark Done</span>
            </span>
            <span
              style={{
                position: 'absolute',
                inset: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                opacity: interpolate(doneProgress, [0.45, 1], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp'
                })
              }}
            >
              <Check size={16} strokeWidth={2.2} />
              <span>Marked Done</span>
            </span>
          </div>
        </div>
      </Interactive.Div>
    </div>
  )
})

/**
 * Scene 4 (252f): Solid-matte Vault UI frame with Ctrl+K command bar,
 * 210px Left Rail (Inbox 3 -> 2, Done 1 -> 2), and adaptive 3-col -> 2-col Masonry reflow
 * paired with a 480px Slide-Over Detail Drawer.
 */
export const VaultTriageScene = memo(function VaultTriageScene({
  theme
}: VaultTriageSceneProps): ReactElement {
  const palette = getRemotionTheme(theme)

  return (
    <StudioCanvas
      theme={theme}
      padding={52}
      style={{
        gap: 22
      }}
    >
      {/* Top Scene Title Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 24
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.12,
            color: palette.textPrimary
          }}
        >
          Adaptive Masonry Vault &amp; Triage
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 15,
            color: palette.textSecondary
          }}
        >
          Inspect full context in a 480px drawer without leaving the grid
        </div>
      </div>

      {/* Solid-matte Desktop Vault Window Shell */}
      <div
        style={{
          flex: 1,
          borderRadius: 20,
          backgroundColor: palette.bgCanvas,
          border: `1.5px solid ${palette.borderStrong}`,
          boxShadow: palette.shadowPopup,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Top Ctrl+K Command Bar */}
        <div
          style={{
            height: 62,
            flexShrink: 0,
            padding: '0 22px',
            backgroundColor: palette.bgSurface,
            borderBottom: `1px solid ${palette.borderSubtle}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <svg
              width={26}
              height={26}
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="15"
                fill="#141416"
                stroke="#2E2E35"
                strokeWidth="2"
              />
              <rect x="16" y="18" width="9" height="28" rx="1.2" fill="#E8E6E1" />
              <path d="M29 28L39 18H48L34 32L48 46H39L29 36V28Z" fill="#E09132" />
            </svg>
            <span style={{ fontSize: 16.5, fontWeight: 700, color: palette.textPrimary }}>
              KlipStash Vault
            </span>
          </div>

          <div
            style={{
              width: 520,
              height: 40,
              borderRadius: 10,
              padding: '0 14px',
              backgroundColor: palette.bgCanvas,
              border: `1px solid ${palette.borderSubtle}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 14.5,
                color: palette.textMuted
              }}
            >
              <Search size={15} strokeWidth={1.75} />
              <span>Search notes, domains, or #tags...</span>
            </span>
            <kbd
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                padding: '3px 8px',
                borderRadius: 6,
                backgroundColor: palette.bgSubtle,
                border: `1px solid ${palette.borderStrong}`,
                color: palette.textSecondary
              }}
            >
              Ctrl+K
            </kbd>
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              padding: '6px 12px',
              borderRadius: 8,
              backgroundColor: palette.accentSoft,
              border: `1px solid ${palette.accentBorder}`,
              color: palette.accentText,
              fontWeight: 600
            }}
          >
            Ctrl+Shift+Space
          </div>
        </div>

        {/* Left Rail + Adaptive Masonry Grid + 480px Drawer */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            minHeight: 0,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <VaultLeftRail theme={theme} />
          <AdaptiveMasonryWorkspace theme={theme} />
        </div>
      </div>
    </StudioCanvas>
  )
})
