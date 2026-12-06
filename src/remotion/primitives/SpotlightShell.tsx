import { memo, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import {
  Easing,
  Interactive,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

export type SpotlightStatusTone = 'neutral' | 'accent' | 'done'

interface SpotlightShellInnerProps {
  readonly theme: Theme
  readonly title: string
  readonly shortcutHint?: string
  readonly statusLabel?: string
  readonly statusTone: SpotlightStatusTone
  readonly footerHint?: string
  readonly width: number
  readonly name: string
  readonly style?: CSSProperties
  readonly children?: ReactNode
}

const SpotlightShellInner = memo(function SpotlightShellInner({
  theme,
  title,
  shortcutHint,
  statusLabel,
  statusTone,
  footerHint,
  width,
  name,
  style,
  children
}: SpotlightShellInnerProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const badgeColors: Record<
    SpotlightStatusTone,
    { readonly bg: string; readonly border: string; readonly fg: string }
  > = {
    neutral: {
      bg: palette.bgSubtle,
      border: palette.borderSubtle,
      fg: palette.textSecondary
    },
    accent: {
      bg: palette.accentSoft,
      border: palette.accentBorder,
      fg: palette.accentText
    },
    done: {
      bg: palette.doneBg,
      border: palette.doneBorder,
      fg: palette.doneText
    }
  }

  const badge = badgeColors[statusTone]

  return (
    <Interactive.Div
      name={name}
      style={{
        position: 'relative',
        width,
        maxWidth: '100%',
        borderRadius: 20,
        overflow: 'hidden',
        /* Frosted-glass web approximation matching Spotlight Quick Capture */
        backgroundColor: palette.bgPopupGlass,
        border: `1.5px solid ${palette.borderStrong}`,
        backdropFilter: 'blur(24px) saturate(140%)',
        WebkitBackdropFilter: 'blur(24px) saturate(140%)',
        boxShadow: `inset 0 1px 0 ${palette.glassTopHighlight}, ${palette.shadowPopup}`,
        fontFamily: FONT_SANS,
        color: palette.textPrimary,
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        scale: interpolate(frame, [0, 0.55 * fps], [0.93, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
          output: 'perceptual-scale'
        }),
        translate: interpolate(frame, [0, 0.55 * fps], ['0px 26px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        }),
        ...style
      }}
    >
      {/* Top specular refraction hairline */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent 6%, ${palette.glassTopHighlight} 30%, ${palette.accent} 50%, ${palette.glassTopHighlight} 70%, transparent 94%)`,
          pointerEvents: 'none',
          opacity: interpolate(frame, [0.1 * fps, 0.6 * fps], [0, 0.9], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          })
        }}
      />

      {/* Spotlight header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          padding: '20px 26px',
          borderBottom: `1px solid ${palette.borderSubtle}`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
          <svg
            width={30}
            height={30}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ flexShrink: 0, display: 'block' }}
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

          <span
            style={{
              fontSize: 19,
              fontWeight: 600,
              letterSpacing: '-0.015em',
              color: palette.textPrimary,
              whiteSpace: 'nowrap'
            }}
          >
            {title}
          </span>

          {shortcutHint ? (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 500,
                padding: '4px 10px',
                borderRadius: 7,
                backgroundColor: palette.bgSubtle,
                border: `1px solid ${palette.borderSubtle}`,
                color: palette.textSecondary,
                whiteSpace: 'nowrap'
              }}
            >
              {shortcutHint}
            </span>
          ) : null}
        </div>

        {statusLabel ? (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px 13px',
              borderRadius: 8,
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 600,
              backgroundColor: badge.bg,
              border: `1px solid ${badge.border}`,
              color: badge.fg,
              whiteSpace: 'nowrap',
              opacity: interpolate(frame, [0.18 * fps, 0.5 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              })
            }}
          >
            {statusLabel}
          </div>
        ) : null}
      </div>

      {/* Main capture content slot */}
      <div
        style={{
          padding: '26px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18
        }}
      >
        {children}
      </div>

      {/* Optional footer action readout */}
      {footerHint ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 28px',
            borderTop: `1px solid ${palette.borderSubtle}`,
            backgroundColor:
              theme === 'dark' ? 'rgba(20, 20, 22, 0.52)' : 'rgba(234, 231, 223, 0.55)',
            fontFamily: FONT_MONO,
            fontSize: 13,
            color: palette.textMuted
          }}
        >
          <span>{footerHint}</span>
          <span style={{ color: palette.accentText, fontWeight: 600 }}>Local Vault</span>
        </div>
      ) : null}
    </Interactive.Div>
  )
})

export interface SpotlightShellProps {
  readonly theme: Theme
  readonly title?: string
  readonly shortcutHint?: string
  readonly statusLabel?: string
  readonly statusTone?: SpotlightStatusTone
  readonly footerHint?: string
  readonly width?: number
  readonly delayFrames?: number
  readonly name?: string
  readonly style?: CSSProperties
  readonly children?: ReactNode
}

/**
 * Frosted-glass Spotlight Quick Capture frame with top specular refraction hairline,
 * Studio Reading header, status badge, and spring scale-in driven by interpolate().
 */
export const SpotlightShell = memo(function SpotlightShell({
  theme,
  title = 'Quick Capture',
  shortcutHint = 'Ctrl+Shift+Space',
  statusLabel = 'Local SQLite',
  statusTone = 'accent',
  footerHint,
  width = 1040,
  delayFrames = 0,
  name = 'Spotlight Quick Capture Frame',
  style,
  children
}: SpotlightShellProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <SpotlightShellInner
          theme={theme}
          title={title}
          shortcutHint={shortcutHint}
          statusLabel={statusLabel}
          statusTone={statusTone}
          footerHint={footerHint}
          width={width}
          name={name}
          style={style}
        >
          {children}
        </SpotlightShellInner>
      </Sequence>
    )
  }

  return (
    <SpotlightShellInner
      theme={theme}
      title={title}
      shortcutHint={shortcutHint}
      statusLabel={statusLabel}
      statusTone={statusTone}
      footerHint={footerHint}
      width={width}
      name={name}
      style={style}
    >
      {children}
    </SpotlightShellInner>
  )
})
