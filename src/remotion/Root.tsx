import type { ReactElement } from 'react'
import { Composition, Folder } from 'remotion'
import { KlipStashLaunchFilm } from './KlipStashLaunchFilm'
import { DuplicateGuardScene } from './scenes/DuplicateGuardScene'
import { IntroHotkeyScene } from './scenes/IntroHotkeyScene'
import { LocalPrivacyOutroScene } from './scenes/LocalPrivacyOutroScene'
import { QuickCaptureScene } from './scenes/QuickCaptureScene'
import { VaultTriageScene } from './scenes/VaultTriageScene'
import { KlipStashSquareCut } from './social/KlipStashSquareCut'
import { KlipStashVerticalReel } from './social/KlipStashVerticalReel'

/**
 * Remotion Studio root registering the 1080p60 KlipStash launch films (Dark & Paper Light),
 * standalone scene compositions, and 9:16 + 1:1 social launch cuts with inline editable metadata.
 */
export function RemotionRoot(): ReactElement {
  return (
    <>
      <Composition
        id="KlipStashLaunchFilm"
        component={KlipStashLaunchFilm}
        durationInFrames={1080}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{ theme: 'dark' }}
      />
      <Composition
        id="KlipStashLaunchFilmLight"
        component={KlipStashLaunchFilm}
        durationInFrames={1080}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{ theme: 'light' }}
      />
      <Folder name="Scenes">
        <Composition
          id="IntroHotkeyScene"
          component={IntroHotkeyScene}
          durationInFrames={216}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{ theme: 'dark' }}
        />
        <Composition
          id="QuickCaptureScene"
          component={QuickCaptureScene}
          durationInFrames={240}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{ theme: 'dark' }}
        />
        <Composition
          id="DuplicateGuardScene"
          component={DuplicateGuardScene}
          durationInFrames={216}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{ theme: 'dark' }}
        />
        <Composition
          id="VaultTriageScene"
          component={VaultTriageScene}
          durationInFrames={252}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{ theme: 'dark' }}
        />
        <Composition
          id="LocalPrivacyOutroScene"
          component={LocalPrivacyOutroScene}
          durationInFrames={228}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{ theme: 'dark' }}
        />
      </Folder>
      <Folder name="Social">
        <Composition
          id="KlipStashVerticalReel"
          component={KlipStashVerticalReel}
          durationInFrames={720}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={{ theme: 'dark' }}
        />
        <Composition
          id="KlipStashSquareCut"
          component={KlipStashSquareCut}
          durationInFrames={720}
          fps={60}
          width={1080}
          height={1080}
          defaultProps={{ theme: 'dark' }}
        />
      </Folder>
    </>
  )
}
