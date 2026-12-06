import { memo, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import {
  AtSign,
  Check,
  ExternalLink,
  GitBranch,
  Inbox,
  Pin,
  ShieldCheck,
  Star
} from 'lucide-react'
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
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

const LANGUAGE_DOT_COLORS: Readonly<Record<string, string>> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Zig: '#EC915C',
  Rust: '#DEA584',
  Python: '#3572A5',
  Go: '#00ADD8'
}

function resolveLanguageColor(language: string, override?: string): string {
  if (override) return override
  return LANGUAGE_DOT_COLORS[language] ?? '#E09132'
}

/* -------------------------------------------------------------------------- */
/* 1. GitHub Repo Smart Card (HD 1080p Remotion Primitive)                    */
/* -------------------------------------------------------------------------- */

interface GitHubSmartCardInnerProps {
  readonly theme: Theme
  readonly ownerRepo: string
  readonly description: string
  readonly stars: string
  readonly language: string
  readonly languageColor?: string
  readonly name: string
  readonly style?: CSSProperties
}

const GitHubSmartCardInner = memo(function GitHubSmartCardInner({
  theme,
  ownerRepo,
  description,
  stars,
  language,
  languageColor,
  name,
  style
}: GitHubSmartCardInnerProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)
  const dotColor = resolveLanguageColor(language, languageColor)

  return (
    <Interactive.Div
      name={name}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        borderRadius: 16,
        padding: '20px 24px',
        backgroundColor: palette.bgCanvas,
        border: `1.5px solid ${palette.borderSubtle}`,
        boxShadow: palette.shadowCard,
        fontFamily: FONT_SANS,
        color: palette.textPrimary,
        opacity: interpolate(frame, [0, 0.32 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.48 * fps], ['0px 20px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        }),
        scale: interpolate(frame, [0, 0.48 * fps], [0.96, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
          output: 'perceptual-scale'
        }),
        ...style
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 0
          }}
        >
          <GitBranch
            size={18}
            strokeWidth={1.75}
            color={palette.accentText}
            style={{ flexShrink: 0 }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '-0.015em',
              color: palette.textPrimary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {ownerRepo}
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 11px',
            borderRadius: 8,
            backgroundColor: palette.accentSoft,
            border: `1px solid ${palette.accentBorder}`,
            color: palette.accentText,
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 600,
            flexShrink: 0,
            opacity: interpolate(frame, [0.16 * fps, 0.44 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1)
            }),
            scale: interpolate(frame, [0.16 * fps, 0.52 * fps], [0.86, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 180 }),
              output: 'perceptual-scale'
            })
          }}
        >
          <Star size={13} strokeWidth={1.75} />
          <span>{stars}</span>
        </div>
      </div>

      <p
        style={{
          margin: '12px 0 0 0',
          fontSize: 15.5,
          lineHeight: 1.5,
          color: palette.textSecondary
        }}
      >
        {description}
      </p>

      <div
        style={{
          marginTop: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          fontFamily: FONT_MONO,
          fontSize: 13.5,
          color: palette.textMuted
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span
            aria-hidden="true"
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: dotColor,
              display: 'inline-block',
              flexShrink: 0
            }}
          />
          <span>{language}</span>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span>github.com</span>
          <ExternalLink size={14} strokeWidth={1.75} />
        </div>
      </div>
    </Interactive.Div>
  )
})

export interface GitHubSmartCardMotionProps {
  readonly theme: Theme
  readonly ownerRepo: string
  readonly description: string
  readonly stars: string
  readonly language: string
  readonly languageColor?: string
  readonly delayFrames?: number
  readonly name?: string
  readonly style?: CSSProperties
}

/** HD 1080p GitHub repository Smart Link card with animated star badge and language dot. */
export const GitHubSmartCardMotion = memo(function GitHubSmartCardMotion({
  theme,
  ownerRepo,
  description,
  stars,
  language,
  languageColor,
  delayFrames = 0,
  name = 'GitHub Repo Smart Card',
  style
}: GitHubSmartCardMotionProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <GitHubSmartCardInner
          theme={theme}
          ownerRepo={ownerRepo}
          description={description}
          stars={stars}
          language={language}
          languageColor={languageColor}
          name={name}
          style={style}
        />
      </Sequence>
    )
  }

  return (
    <GitHubSmartCardInner
      theme={theme}
      ownerRepo={ownerRepo}
      description={description}
      stars={stars}
      language={language}
      languageColor={languageColor}
      name={name}
      style={style}
    />
  )
})

/* -------------------------------------------------------------------------- */
/* 2. Threads Login-Wall Resilient Smart Card (HD 1080p Remotion Primitive)   */
/* -------------------------------------------------------------------------- */

interface ThreadsSmartCardInnerProps {
  readonly theme: Theme
  readonly handle: string
  readonly domain: string
  readonly statusNote: string
  readonly excerpt?: string
  readonly name: string
  readonly style?: CSSProperties
}

const ThreadsSmartCardInner = memo(function ThreadsSmartCardInner({
  theme,
  handle,
  domain,
  statusNote,
  excerpt,
  name,
  style
}: ThreadsSmartCardInnerProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name={name}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        borderRadius: 16,
        padding: '20px 24px',
        backgroundColor: palette.bgCanvas,
        border: `1.5px solid ${palette.borderSubtle}`,
        boxShadow: palette.shadowCard,
        fontFamily: FONT_SANS,
        color: palette.textPrimary,
        opacity: interpolate(frame, [0, 0.32 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.48 * fps], ['0px 20px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        }),
        scale: interpolate(frame, [0, 0.48 * fps], [0.96, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
          output: 'perceptual-scale'
        }),
        ...style
      }}
    >
      <div
        style={{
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
            gap: 9,
            minWidth: 0
          }}
        >
          <AtSign
            size={17}
            strokeWidth={1.75}
            color={palette.accentText}
            style={{ flexShrink: 0 }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: palette.textPrimary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {handle}
          </span>
        </div>

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '4px 11px',
            borderRadius: 7,
            backgroundColor: palette.accentSoft,
            color: palette.accentText,
            fontSize: 13.5,
            fontWeight: 600,
            flexShrink: 0
          }}
        >
          Threads
        </span>
      </div>

      {excerpt ? (
        <p
          style={{
            margin: '12px 0 0 0',
            fontSize: 15.5,
            lineHeight: 1.5,
            color: palette.textSecondary
          }}
        >
          {excerpt}
        </p>
      ) : null}

      <div
        style={{
          marginTop: 14,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 12px',
          borderRadius: 8,
          backgroundColor: palette.bgSubtle,
          border: `1px solid ${palette.borderSubtle}`,
          fontSize: 13.5,
          fontWeight: 500,
          color: palette.textSecondary,
          opacity: interpolate(frame, [0.18 * fps, 0.48 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.18 * fps, 0.52 * fps],
            ['-10px 0px', '0px 0px'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({ damping: 200 })
            }
          )
        }}
      >
        <ShieldCheck size={15} strokeWidth={1.75} color={palette.accentText} />
        <span>{statusNote}</span>
      </div>

      <div
        style={{
          marginTop: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          fontFamily: FONT_MONO,
          fontSize: 13.5,
          color: palette.textMuted
        }}
      >
        <span>{domain}</span>
        <ExternalLink size={14} strokeWidth={1.75} />
      </div>
    </Interactive.Div>
  )
})

export interface ThreadsSmartCardMotionProps {
  readonly theme: Theme
  readonly handle: string
  readonly domain?: string
  readonly statusNote?: string
  readonly excerpt?: string
  readonly delayFrames?: number
  readonly name?: string
  readonly style?: CSSProperties
}

/** HD 1080p Threads login-wall resilient @handle Smart Link card. */
export const ThreadsSmartCardMotion = memo(function ThreadsSmartCardMotion({
  theme,
  handle,
  domain = 'threads.net',
  statusNote = 'Login-wall resilient local card',
  excerpt,
  delayFrames = 0,
  name = 'Threads Smart Card',
  style
}: ThreadsSmartCardMotionProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <ThreadsSmartCardInner
          theme={theme}
          handle={handle}
          domain={domain}
          statusNote={statusNote}
          excerpt={excerpt}
          name={name}
          style={style}
        />
      </Sequence>
    )
  }

  return (
    <ThreadsSmartCardInner
      theme={theme}
      handle={handle}
      domain={domain}
      statusNote={statusNote}
      excerpt={excerpt}
      name={name}
      style={style}
    />
  )
})

/* -------------------------------------------------------------------------- */
/* 3. Masonry Note Card with Pure interpolate() Inbox -> Done Transition      */
/* -------------------------------------------------------------------------- */

interface VaultStatusBadgeProps {
  readonly theme: Theme
  readonly markDoneAtFrame?: number
}

/**
 * Isolated frame-interpolated Inbox -> Done status pill.
 * Zero CSS transitions: color, scale pulse, and label swap are computed directly from frame.
 */
const VaultStatusBadge = memo(function VaultStatusBadge({
  theme,
  markDoneAtFrame
}: VaultStatusBadgeProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const transitionWindow = 0.32 * fps
  const transitionFrame =
    markDoneAtFrame === undefined ? 0 : frame - markDoneAtFrame

  const progress =
    markDoneAtFrame === undefined
      ? 0
      : interpolate(transitionFrame, [0, transitionWindow], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        })

  const backgroundColor = interpolateColors(
    progress,
    [0, 1],
    [palette.accentSoft, palette.doneBg]
  )
  const borderColor = interpolateColors(
    progress,
    [0, 1],
    [palette.accentBorder, palette.doneBorder]
  )
  const textColor = interpolateColors(
    progress,
    [0, 1],
    [palette.accentText, palette.doneText]
  )

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 30,
        minWidth: 92,
        paddingLeft: 12,
        paddingRight: 12,
        borderRadius: 8,
        backgroundColor,
        border: `1px solid ${borderColor}`,
        color: textColor,
        fontFamily: FONT_MONO,
        fontSize: 13,
        fontWeight: 600,
        overflow: 'hidden',
        scale:
          markDoneAtFrame === undefined
            ? 1
            : interpolate(
                transitionFrame,
                [0, 0.14 * fps, 0.38 * fps],
                [1, 1.08, 1],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.spring({ damping: 16, stiffness: 240 }),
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
          gap: 6,
          opacity: interpolate(progress, [0, 0.55], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          }),
          translate: interpolate(progress, [0, 0.65], ['0px 0px', '0px -10px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
        }}
      >
        <Inbox size={13} strokeWidth={1.75} />
        <span>Inbox</span>
      </span>

      <span
        style={{
          position: 'absolute',
          inset: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          opacity: interpolate(progress, [0.42, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          }),
          translate: interpolate(progress, [0.35, 1], ['0px 10px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
        }}
      >
        <Check size={14} strokeWidth={2} />
        <span>Done</span>
      </span>
    </div>
  )
})

interface VaultNoteCardInnerProps {
  readonly theme: Theme
  readonly body: string
  readonly tags: readonly string[]
  readonly timestampLabel: string
  readonly sourceLabel?: string
  readonly pinned: boolean
  readonly markDoneAtFrame?: number
  readonly highlighted: boolean
  readonly name: string
  readonly style?: CSSProperties
  readonly children?: ReactNode
}

const VaultNoteCardInner = memo(function VaultNoteCardInner({
  theme,
  body,
  tags,
  timestampLabel,
  sourceLabel,
  pinned,
  markDoneAtFrame,
  highlighted,
  name,
  style,
  children
}: VaultNoteCardInnerProps): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const doneProgress =
    markDoneAtFrame === undefined
      ? 0
      : interpolate(frame - markDoneAtFrame, [0, 0.34 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        })

  const borderColor = highlighted
    ? interpolateColors(
        doneProgress,
        [0, 1],
        [palette.accentBorder, palette.doneBorder]
      )
    : interpolateColors(
        doneProgress,
        [0, 1],
        [palette.borderSubtle, palette.doneBorder]
      )

  return (
    <Interactive.Div
      name={name}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        borderRadius: 18,
        padding: '22px 24px',
        backgroundColor: palette.bgSurface,
        border: `1.5px solid ${borderColor}`,
        boxShadow: palette.shadowCard,
        fontFamily: FONT_SANS,
        color: palette.textPrimary,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        opacity: interpolate(frame, [0, 0.34 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.52 * fps], ['0px 26px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        }),
        scale: interpolate(frame, [0, 0.52 * fps], [0.95, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
          output: 'perceptual-scale'
        }),
        ...style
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
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {sourceLabel ? (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '4px 10px',
                borderRadius: 7,
                backgroundColor: palette.bgSubtle,
                border: `1px solid ${palette.borderSubtle}`,
                fontSize: 13,
                fontWeight: 600,
                color: palette.textSecondary
              }}
            >
              {sourceLabel}
            </span>
          ) : null}

          {pinned ? (
            <span
              aria-label="Pinned note"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 28,
                height: 28,
                borderRadius: 7,
                backgroundColor: palette.accentSoft,
                color: palette.accentText
              }}
            >
              <Pin size={13} strokeWidth={1.75} />
            </span>
          ) : null}
        </div>

        <VaultStatusBadge theme={theme} markDoneAtFrame={markDoneAtFrame} />
      </div>

      <p
        style={{
          margin: 0,
          fontSize: 17,
          lineHeight: 1.54,
          color: palette.textPrimary,
          opacity: interpolate(doneProgress, [0, 1], [1, 0.84], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
        }}
      >
        {body}
      </p>

      {children ? <div>{children}</div> : null}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 500,
                padding: '4px 9px',
                borderRadius: 7,
                backgroundColor: palette.bgSubtle,
                color: palette.accentText
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            color: palette.textMuted,
            whiteSpace: 'nowrap'
          }}
        >
          {timestampLabel}
        </span>
      </div>
    </Interactive.Div>
  )
})

export interface VaultNoteCardMotionProps {
  readonly theme: Theme
  readonly body: string
  readonly tags: readonly string[]
  readonly timestampLabel: string
  readonly sourceLabel?: string
  readonly pinned?: boolean
  readonly delayFrames?: number
  /** Local frame (after delayFrames) where the Inbox badge smoothly transitions to Done. */
  readonly markDoneAtFrame?: number
  readonly highlighted?: boolean
  readonly name?: string
  readonly style?: CSSProperties
  readonly children?: ReactNode
}

/**
 * HD 1080p Masonry Vault note card with pure interpolate()-driven Inbox to Done transition.
 * Supports nested GitHubSmartCardMotion or ThreadsSmartCardMotion children.
 */
export const VaultNoteCardMotion = memo(function VaultNoteCardMotion({
  theme,
  body,
  tags,
  timestampLabel,
  sourceLabel,
  pinned = false,
  delayFrames = 0,
  markDoneAtFrame,
  highlighted = false,
  name = 'Masonry Vault Note Card',
  style,
  children
}: VaultNoteCardMotionProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <VaultNoteCardInner
          theme={theme}
          body={body}
          tags={tags}
          timestampLabel={timestampLabel}
          sourceLabel={sourceLabel}
          pinned={pinned}
          markDoneAtFrame={markDoneAtFrame}
          highlighted={highlighted}
          name={name}
          style={style}
        >
          {children}
        </VaultNoteCardInner>
      </Sequence>
    )
  }

  return (
    <VaultNoteCardInner
      theme={theme}
      body={body}
      tags={tags}
      timestampLabel={timestampLabel}
      sourceLabel={sourceLabel}
      pinned={pinned}
      markDoneAtFrame={markDoneAtFrame}
      highlighted={highlighted}
      name={name}
      style={style}
    >
      {children}
    </VaultNoteCardInner>
  )
})
