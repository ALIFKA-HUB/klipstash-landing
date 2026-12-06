import { memo, type ReactElement } from 'react'
import { Check, CornerDownLeft, GitBranch, Hash } from 'lucide-react'
import {
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { GitHubSmartCardMotion } from '../primitives/SmartCardMotion'
import { SpotlightShell } from '../primitives/SpotlightShell'
import { StudioCanvas } from '../primitives/StudioCanvas'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

export type QuickCaptureSceneProps = {
  readonly theme: Theme
}

const URL_SEGMENT = 'https://github.com/vercel/ai'
const TAG_SEGMENT = ' #ai-sdk'
const FULL_CAPTURE_INPUT = `${URL_SEGMENT}${TAG_SEGMENT}`

const QuickCaptureHeader = memo(function QuickCaptureHeader({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name="Quick Capture Scene Heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        width: 1180,
        maxWidth: '100%',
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
        Paste a link. Watch it structure itself.
      </div>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 21,
          lineHeight: 1.45,
          color: palette.textSecondary,
          maxWidth: 780
        }}
      >
        URLs and inline #tags are detected as you type, enriching repositories into readable smart cards.
      </div>
    </Interactive.Div>
  )
})

const LiveCaptureTypingArea = memo(function LiveCaptureTypingArea({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  const charCount = Math.floor(
    interpolate(frame, [0.4 * fps, 1.6 * fps], [0, FULL_CAPTURE_INPUT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    })
  )

  const typedUrl = FULL_CAPTURE_INPUT.slice(0, Math.min(charCount, URL_SEGMENT.length))
  const typedTag =
    charCount > URL_SEGMENT.length
      ? FULL_CAPTURE_INPUT.slice(URL_SEGMENT.length, charCount)
      : ''

  const caretVisible = frame < 2.85 * fps && Math.floor(frame / 16) % 2 === 0

  const inputBorderColor = interpolateColors(
    frame,
    [0.3 * fps, 0.55 * fps, 2.85 * fps, 3.2 * fps],
    [palette.borderSubtle, palette.accentBorder, palette.accentBorder, palette.doneBorder]
  )

  const saveProgress = interpolate(frame, [2.9 * fps, 3.25 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1)
  })

  const saveButtonBg = interpolateColors(
    saveProgress,
    [0, 1],
    [palette.btnPrimaryBg, palette.doneBg]
  )
  const saveButtonBorder = interpolateColors(
    saveProgress,
    [0, 1],
    [palette.btnPrimaryBg, palette.doneBorder]
  )
  const saveButtonColor = interpolateColors(
    saveProgress,
    [0, 1],
    [palette.btnPrimaryFg, palette.doneText]
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Live typing surface */}
      <div
        style={{
          minHeight: 82,
          borderRadius: 14,
          padding: '20px 22px',
          backgroundColor: palette.bgCanvas,
          border: `1.5px solid ${inputBorderColor}`,
          display: 'flex',
          alignItems: 'center',
          fontFamily: FONT_MONO,
          fontSize: 25,
          fontWeight: 500,
          letterSpacing: '-0.015em',
          lineHeight: 1.4
        }}
      >
        <span style={{ color: palette.textPrimary, whiteSpace: 'pre' }}>{typedUrl}</span>
        {typedTag ? (
          <span style={{ color: palette.accentText, fontWeight: 600, whiteSpace: 'pre' }}>
            {typedTag}
          </span>
        ) : null}
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            width: 3,
            height: 29,
            marginLeft: 3,
            borderRadius: 2,
            backgroundColor: palette.accent,
            opacity: caretVisible ? 1 : 0
          }}
        />
      </div>

      {/* Live detected source chip, tag pill, and Save Note action */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          minHeight: 42
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 8,
              backgroundColor:
                theme === 'dark'
                  ? 'rgba(148, 163, 184, 0.14)'
                  : 'rgba(35, 34, 32, 0.08)',
              border: `1px solid ${palette.borderStrong}`,
              color: palette.textPrimary,
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 600,
              opacity: interpolate(frame, [1.05 * fps, 1.32 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              }),
              scale: interpolate(frame, [1.05 * fps, 1.42 * fps], [0.85, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 180 }),
                output: 'perceptual-scale'
              })
            }}
          >
            <GitBranch size={15} strokeWidth={1.75} color={palette.accentText} />
            <span>GitHub</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '7px 13px',
              borderRadius: 8,
              backgroundColor: palette.accentSoft,
              border: `1px solid ${palette.accentBorder}`,
              color: palette.accentText,
              fontFamily: FONT_MONO,
              fontSize: 14.5,
              fontWeight: 600,
              opacity: interpolate(frame, [1.55 * fps, 1.82 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              }),
              scale: interpolate(frame, [1.55 * fps, 1.92 * fps], [0.85, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({ damping: 180 }),
                output: 'perceptual-scale'
              })
            }}
          >
            <Hash size={14} strokeWidth={1.75} />
            <span>ai-sdk</span>
          </div>

          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              color: palette.textMuted,
              opacity: interpolate(frame, [1.75 * fps, 2.05 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1)
              })
            }}
          >
            Repo metadata enriched
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: 42,
            minWidth: 168,
            paddingLeft: 18,
            paddingRight: 18,
            borderRadius: 10,
            backgroundColor: saveButtonBg,
            border: `1.5px solid ${saveButtonBorder}`,
            color: saveButtonColor,
            fontFamily: FONT_SANS,
            fontSize: 15,
            fontWeight: 600,
            overflow: 'hidden',
            scale: interpolate(
              frame,
              [2.82 * fps, 2.94 * fps, 3.16 * fps],
              [1, 0.95, 1],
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
              gap: 8,
              opacity: interpolate(saveProgress, [0, 0.5], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp'
              })
            }}
          >
            <span>Save Note</span>
            <CornerDownLeft size={14} strokeWidth={2} />
          </span>
          <span
            style={{
              position: 'absolute',
              inset: 0,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              opacity: interpolate(saveProgress, [0.45, 1], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp'
              })
            }}
          >
            <Check size={16} strokeWidth={2.2} />
            <span>Saved to Inbox</span>
          </span>
        </div>
      </div>
    </div>
  )
})

/**
 * Scene 2 (240f): Frosted-glass SpotlightShell opening with spring physics,
 * live character typing of `https://github.com/vercel/ai #ai-sdk`, source/tag chips,
 * and HD GitHubSmartCardMotion materializing with 14.8k stars and TypeScript dot.
 */
export const QuickCaptureScene = memo(function QuickCaptureScene({
  theme
}: QuickCaptureSceneProps): ReactElement {
  return (
    <StudioCanvas
      theme={theme}
      padding={76}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        gap: 34
      }}
    >
      <QuickCaptureHeader theme={theme} />

      <SpotlightShell
        theme={theme}
        width={1180}
        delayFrames={6}
        title="Quick Capture"
        shortcutHint="Ctrl+Shift+Space"
        statusLabel="Auto-Enrich Active"
        statusTone="accent"
        footerHint="Enter to save to Inbox  |  Esc to close"
        name="Quick Capture Spotlight Window"
      >
        <LiveCaptureTypingArea theme={theme} />

        <GitHubSmartCardMotion
          theme={theme}
          ownerRepo="vercel/ai"
          description="The AI Toolkit for TypeScript. Build AI-powered applications with React, Svelte, Vue, and Solid."
          stars="14.8k"
          language="TypeScript"
          languageColor="#3178C6"
          delayFrames={104}
          name="Enriched Vercel AI Repo Card"
        />
      </SpotlightShell>
    </StudioCanvas>
  )
})
