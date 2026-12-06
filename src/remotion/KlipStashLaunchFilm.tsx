import { memo, type ReactElement } from 'react'
import { TransitionSeries, linearTiming } from '@remotion/transitions'
import { fade } from '@remotion/transitions/fade'
import { slide } from '@remotion/transitions/slide'
import { AbsoluteFill } from 'remotion'
import type { Theme } from '../types'
import { DuplicateGuardScene } from './scenes/DuplicateGuardScene'
import { IntroHotkeyScene } from './scenes/IntroHotkeyScene'
import { LocalPrivacyOutroScene } from './scenes/LocalPrivacyOutroScene'
import { QuickCaptureScene } from './scenes/QuickCaptureScene'
import { VaultTriageScene } from './scenes/VaultTriageScene'
import { getRemotionTheme } from './theme'
import { SCENE_DURATIONS, TRANSITION_FRAMES } from './timeline'

export type KlipStashLaunchFilmProps = {
  readonly theme: Theme
}

/**
 * Full 1920x1080 @ 60fps KlipStash product film (1080 frames / 18.00s).
 * Joins all five storyboard scenes via 18-frame TransitionSeries overlaps
 * aligned exactly to `FILM_CHAPTERS[i].startFrame`.
 */
export const KlipStashLaunchFilm = memo(function KlipStashLaunchFilm({
  theme
}: KlipStashLaunchFilmProps): ReactElement {
  const palette = getRemotionTheme(theme)

  return (
    <AbsoluteFill style={{ backgroundColor: palette.bgCanvas }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="Instant Hotkey Capture"
          durationInFrames={SCENE_DURATIONS.hotkeyCapture}
        >
          <IntroHotkeyScene theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Platform-Aware Smart Cards"
          durationInFrames={SCENE_DURATIONS.smartCards}
        >
          <QuickCaptureScene theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Zero-Friction Duplicate Guard"
          durationInFrames={SCENE_DURATIONS.duplicateGuard}
        >
          <DuplicateGuardScene theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Masonry Vault & Triage"
          durationInFrames={SCENE_DURATIONS.vaultTriage}
        >
          <VaultTriageScene theme={theme} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Local-First & Portable Backup"
          durationInFrames={SCENE_DURATIONS.localPrivacy}
        >
          <LocalPrivacyOutroScene theme={theme} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  )
})
