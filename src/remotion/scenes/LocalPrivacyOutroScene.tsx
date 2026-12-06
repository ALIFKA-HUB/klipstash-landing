import { memo, type ReactElement, type ReactNode } from 'react'
import {
  Database,
  Download,
  FolderArchive,
  HardDrive,
  PackageCheck,
  Shield
} from 'lucide-react'
import {
  AbsoluteFill,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from 'remotion'
import type { Theme } from '../../types'
import { AnimatedBrandMark } from '../primitives/AnimatedBrandMark'
import { StudioCanvas } from '../primitives/StudioCanvas'
import { FONT_MONO, FONT_SANS, getRemotionTheme } from '../theme'

export type LocalPrivacyOutroSceneProps = {
  readonly theme: Theme
}

interface ArchCardProps {
  readonly theme: Theme
  readonly icon: ReactNode
  readonly pathBadge: string
  readonly title: string
  readonly description: string
  readonly accentCard?: boolean
  readonly delayFrames: number
  readonly name: string
}

const ArchCardInner = memo(function ArchCardInner({
  theme,
  icon,
  pathBadge,
  title,
  description,
  accentCard,
  name
}: Omit<ArchCardProps, 'delayFrames'>): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <Interactive.Div
      name={name}
      style={{
        borderRadius: 18,
        padding: '28px 30px',
        backgroundColor: palette.bgSurface,
        border: `1.5px solid ${accentCard ? palette.accentBorder : palette.borderSubtle}`,
        boxShadow: palette.shadowCard,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        opacity: interpolate(frame, [0, 0.34 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(frame, [0, 0.48 * fps], ['0px 24px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 })
        }),
        scale: interpolate(frame, [0, 0.48 * fps], [0.95, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({ damping: 200 }),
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
          {icon}
        </div>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13.5,
            fontWeight: 600,
            padding: '5px 11px',
            borderRadius: 7,
            backgroundColor: palette.bgSubtle,
            border: `1px solid ${palette.borderSubtle}`,
            color: palette.accentText
          }}
        >
          {pathBadge}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: palette.textPrimary
          }}
        >
          {title}
        </div>
        <p
          style={{
            margin: 0,
            fontFamily: FONT_SANS,
            fontSize: 16.5,
            lineHeight: 1.5,
            color: palette.textSecondary
          }}
        >
          {description}
        </p>
      </div>
    </Interactive.Div>
  )
})

const ArchCard = memo(function ArchCard({
  delayFrames,
  ...rest
}: ArchCardProps): ReactElement {
  if (delayFrames > 0) {
    return (
      <Sequence from={delayFrames} layout="none">
        <ArchCardInner {...rest} />
      </Sequence>
    )
  }
  return <ArchCardInner {...rest} />
})

const LocalArchitectureStage = memo(function LocalArchitectureStage({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <AbsoluteFill
      style={{
        padding: 84,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 34,
        opacity: interpolate(frame, [1.92 * fps, 2.34 * fps], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1)
        }),
        translate: interpolate(
          frame,
          [1.92 * fps, 2.34 * fps],
          ['0px 0px', '0px -22px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }
        ),
        scale: interpolate(frame, [1.92 * fps, 2.34 * fps], [1, 0.96], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          output: 'perceptual-scale'
        })
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          opacity: interpolate(frame, [0, 0.34 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          })
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 600,
            color: palette.accentText
          }}
        >
          <Shield size={16} strokeWidth={1.75} />
          <span>100% Local-First Architecture</span>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.12,
            paddingBottom: 4,
            color: palette.textPrimary
          }}
        >
          Your research stays on your disk.
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 21,
            color: palette.textSecondary,
            maxWidth: 840
          }}
        >
          Zero cloud sync requirements, zero telemetry, and clean one-file portability whenever you move machines.
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24
        }}
      >
        <ArchCard
          theme={theme}
          icon={<Database size={22} strokeWidth={1.75} />}
          pathBadge="vault.db"
          title="Embedded SQLite WASM"
          description="Notes, normalized URLs, tags, and FTS5 search indexes live in one clean local database file."
          accentCard
          delayFrames={8}
          name="Architecture Card SQLite"
        />
        <ArchCard
          theme={theme}
          icon={<HardDrive size={22} strokeWidth={1.75} />}
          pathBadge="attachments/"
          title="Native Image & File Folder"
          description="Pasted screenshots and clipped media stay readable as standard files alongside your database."
          delayFrames={16}
          name="Architecture Card Attachments"
        />
        <ArchCard
          theme={theme}
          icon={<FolderArchive size={22} strokeWidth={1.75} />}
          pathBadge="backup.zip"
          title="One-Click .zip Export & Import"
          description="Bundle vault.db and attachments/ into a portable archive for instant backup or transfer."
          delayFrames={24}
          name="Architecture Card Zip Backup"
        />
        <ArchCard
          theme={theme}
          icon={<PackageCheck size={22} strokeWidth={1.75} />}
          pathBadge="KlipStash-Portable.exe"
          title="Windows Portable Executable"
          description="Run directly on Windows without admin elevation, forced cloud sign-in, or background updaters."
          accentCard
          delayFrames={32}
          name="Architecture Card Portable Exe"
        />
      </div>
    </AbsoluteFill>
  )
})

const BrandOutroLockup = memo(function BrandOutroLockup({
  theme
}: {
  readonly theme: Theme
}): ReactElement {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const palette = getRemotionTheme(theme)

  return (
    <AbsoluteFill
      style={{
        padding: 84,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 30
      }}
    >
      <AnimatedBrandMark
        size={118}
        theme={theme}
        showGlow
        name="Outro KlipStash BrandMark"
      />

      <Interactive.Div
        name="Outro Brand Headline"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: interpolate(frame, [0.16 * fps, 0.56 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          translate: interpolate(
            frame,
            [0.16 * fps, 0.65 * fps],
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
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: palette.textSecondary
          }}
        >
          KlipStash
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            paddingBottom: 6,
            color: palette.textPrimary
          }}
        >
          <span>Catch fast. </span>
          <span style={{ color: palette.accentText }}>Find anytime.</span>
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Outro Download Pill"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          marginTop: 6,
          opacity: interpolate(frame, [0.42 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),
          scale: interpolate(frame, [0.42 * fps, 0.85 * fps], [0.92, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({ damping: 200 }),
            output: 'perceptual-scale'
          })
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 26px',
            borderRadius: 12,
            backgroundColor: palette.btnPrimaryBg,
            color: palette.btnPrimaryFg,
            fontFamily: FONT_SANS,
            fontSize: 19,
            fontWeight: 700,
            boxShadow: palette.shadowCard
          }}
        >
          <Download size={19} strokeWidth={2} />
          <span>Download for Windows</span>
        </div>

        <div
          style={{
            padding: '14px 22px',
            borderRadius: 12,
            backgroundColor: palette.bgSurface,
            border: `1.5px solid ${palette.borderStrong}`,
            fontFamily: FONT_MONO,
            fontSize: 16,
            color: palette.textSecondary
          }}
        >
          github.com/ALIFKA-HUB/klipstash
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  )
})

/**
 * Scene 5 (228f): 100% local SQLite WASM + attachments/ + .zip backup + Windows Portable .exe
 * architectural bento cards transitioning cleanly into the closing KlipStash BrandMark lockup.
 */
export const LocalPrivacyOutroScene = memo(function LocalPrivacyOutroScene({
  theme
}: LocalPrivacyOutroSceneProps): ReactElement {
  return (
    <StudioCanvas theme={theme} padding={0}>
      <LocalArchitectureStage theme={theme} />
      <Sequence from={128} layout="none">
        <BrandOutroLockup theme={theme} />
      </Sequence>
    </StudioCanvas>
  )
})
