export const VERTICAL_WIDTH = 1080 as const
export const VERTICAL_HEIGHT = 1920 as const
export const SQUARE_SIZE = 1080 as const
export const SOCIAL_FPS = 60 as const

/** Overlap duration in frames for each TransitionSeries cut between social beats (0.25s at 60fps). */
export const SOCIAL_TRANSITION_FRAMES = 15 as const

export type SocialFormat = 'vertical' | 'square'

export type SocialBeatId = 'hook-hotkey' | 'capture-guard' | 'vault-cta'

export interface SocialBeat {
  readonly id: SocialBeatId
  readonly label: string
  readonly shortLabel: string
  readonly startFrame: number
  readonly durationInFrames: number
}

export interface SocialSafeZone {
  readonly top: number
  readonly right: number
  readonly bottom: number
  readonly left: number
}

export const SOCIAL_BEAT_DURATIONS = {
  hookHotkey: 225,
  captureGuard: 270,
  vaultCta: 255
} as const

/**
 * Three-beat 60fps social cut timeline shared by 9:16 Vertical Reel and 1:1 Square Cut.
 * Overlap math: 225 + 270 + 255 - (2 * 15) = 720 frames (12.00s at 60fps).
 */
export const SOCIAL_BEATS: readonly SocialBeat[] = [
  {
    id: 'hook-hotkey',
    label: 'Hook and Global Hotkey',
    shortLabel: 'Hook',
    startFrame: 0,
    durationInFrames: SOCIAL_BEAT_DURATIONS.hookHotkey
  },
  {
    id: 'capture-guard',
    label: 'Smart Capture and Duplicate Guard',
    shortLabel: 'Capture',
    startFrame: SOCIAL_BEAT_DURATIONS.hookHotkey - SOCIAL_TRANSITION_FRAMES,
    durationInFrames: SOCIAL_BEAT_DURATIONS.captureGuard
  },
  {
    id: 'vault-cta',
    label: 'Local Vault and Windows Download',
    shortLabel: 'Vault',
    startFrame:
      SOCIAL_BEAT_DURATIONS.hookHotkey +
      SOCIAL_BEAT_DURATIONS.captureGuard -
      SOCIAL_TRANSITION_FRAMES * 2,
    durationInFrames: SOCIAL_BEAT_DURATIONS.vaultCta
  }
] as const

export const SOCIAL_DURATION_FRAMES = 720 as const

/**
 * Safe-zone insets in pixels protecting key headlines, UI cards, and CTAs from
 * Reels, Shorts, TikTok, and square social feed chrome overlays.
 */
export const SOCIAL_SAFE_ZONES: Readonly<Record<SocialFormat, SocialSafeZone>> = {
  vertical: {
    top: 172,
    right: 68,
    bottom: 284,
    left: 68
  },
  square: {
    top: 64,
    right: 64,
    bottom: 72,
    left: 64
  }
}

/** Computes exact TransitionSeries total frame count across all social beats (720 frames = 12.00s). */
export function getSocialTotalDurationInFrames(): number {
  const rawTotal = SOCIAL_BEATS.reduce((sum, beat) => sum + beat.durationInFrames, 0)
  const transitionOverlapCount = Math.max(0, SOCIAL_BEATS.length - 1)
  return rawTotal - transitionOverlapCount * SOCIAL_TRANSITION_FRAMES
}

/** Resolves the active social beat for any playback frame on the 12.00s timeline. */
export function getSocialBeatForFrame(frame: number): SocialBeat {
  const clamped = Math.max(0, frame)
  let active = SOCIAL_BEATS[0]
  for (const beat of SOCIAL_BEATS) {
    if (clamped >= beat.startFrame) {
      active = beat
    } else {
      break
    }
  }
  return active
}

/** Infers vertical vs square social format from active Remotion composition dimensions. */
export function resolveSocialFormat(width: number, height: number): SocialFormat {
  return height > width ? 'vertical' : 'square'
}

/** Returns HUD-safe padding margins for the active portrait or square canvas dimensions. */
export function getSocialSafeZone(width: number, height: number): SocialSafeZone {
  return SOCIAL_SAFE_ZONES[resolveSocialFormat(width, height)]
}
