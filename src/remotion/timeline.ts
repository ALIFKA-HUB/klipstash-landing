export const VIDEO_WIDTH = 1920 as const
export const VIDEO_HEIGHT = 1080 as const
export const VIDEO_FPS = 60 as const

/** Overlap duration in frames for each TransitionSeries cut between scenes (0.30s at 60fps). */
export const TRANSITION_FRAMES = 18 as const

export type FilmChapterId =
  | 'hotkey-capture'
  | 'smart-cards'
  | 'duplicate-guard'
  | 'vault-triage'
  | 'local-privacy'

export interface FilmChapter {
  readonly id: FilmChapterId
  readonly label: string
  readonly shortLabel: string
  readonly startFrame: number
  readonly durationInFrames: number
}

export const SCENE_DURATIONS = {
  hotkeyCapture: 216,
  smartCards: 240,
  duplicateGuard: 216,
  vaultTriage: 252,
  localPrivacy: 228
} as const

/**
 * Five-scene 1080p60 storyboard timeline.
 * Each chapter's `startFrame` accounts for the 18-frame TransitionSeries overlap
 * between consecutive scenes so chapter jump pills seek cleanly into each scene:
 * 216 + 240 + 216 + 252 + 228 - (4 * 18) = 1080 frames (18.00s at 60fps).
 */
export const FILM_CHAPTERS: readonly FilmChapter[] = [
  {
    id: 'hotkey-capture',
    label: 'Instant Hotkey Capture',
    shortLabel: 'Capture',
    startFrame: 0,
    durationInFrames: SCENE_DURATIONS.hotkeyCapture
  },
  {
    id: 'smart-cards',
    label: 'Platform-Aware Smart Cards',
    shortLabel: 'Smart Cards',
    startFrame: SCENE_DURATIONS.hotkeyCapture - TRANSITION_FRAMES,
    durationInFrames: SCENE_DURATIONS.smartCards
  },
  {
    id: 'duplicate-guard',
    label: 'Zero-Friction Duplicate Guard',
    shortLabel: 'Duplicates',
    startFrame:
      SCENE_DURATIONS.hotkeyCapture +
      SCENE_DURATIONS.smartCards -
      TRANSITION_FRAMES * 2,
    durationInFrames: SCENE_DURATIONS.duplicateGuard
  },
  {
    id: 'vault-triage',
    label: 'Masonry Vault & Triage',
    shortLabel: 'Vault',
    startFrame:
      SCENE_DURATIONS.hotkeyCapture +
      SCENE_DURATIONS.smartCards +
      SCENE_DURATIONS.duplicateGuard -
      TRANSITION_FRAMES * 3,
    durationInFrames: SCENE_DURATIONS.vaultTriage
  },
  {
    id: 'local-privacy',
    label: 'Local-First & Portable Backup',
    shortLabel: 'Privacy',
    startFrame:
      SCENE_DURATIONS.hotkeyCapture +
      SCENE_DURATIONS.smartCards +
      SCENE_DURATIONS.duplicateGuard +
      SCENE_DURATIONS.vaultTriage -
      TRANSITION_FRAMES * 4,
    durationInFrames: SCENE_DURATIONS.localPrivacy
  }
] as const

/** Computes exact TransitionSeries total frame count across all chapters (1080 frames = 18.0s). */
export function getTotalFilmDurationInFrames(): number {
  const rawTotal = FILM_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.durationInFrames,
    0
  )
  const transitionOverlapCount = Math.max(0, FILM_CHAPTERS.length - 1)
  return rawTotal - transitionOverlapCount * TRANSITION_FRAMES
}

/** Resolves the active chapter for any playback frame on the composite timeline. */
export function getChapterForFrame(frame: number): FilmChapter {
  const clamped = Math.max(0, frame)
  let active = FILM_CHAPTERS[0]
  for (const chapter of FILM_CHAPTERS) {
    if (clamped >= chapter.startFrame) {
      active = chapter
    } else {
      break
    }
  }
  return active
}
