import {
  FILM_CHAPTERS,
  getTotalFilmDurationInFrames,
  type FilmChapter
} from '../remotion/timeline'

/**
 * Resolves the active storyboard chapter for any playback frame.
 * Clamps negative, NaN, and out-of-bounds frames safely to valid timeline bounds.
 */
export function getActiveChapterForFrame(frame: number): FilmChapter {
  const totalFrames = getTotalFilmDurationInFrames()
  const maxFrame = Math.max(0, totalFrames - 1)
  const safeFrame = Number.isFinite(frame) ? Math.floor(frame) : 0
  const clamped = Math.min(maxFrame, Math.max(0, safeFrame))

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

/**
 * Formats a frame number at a given frame rate as a zero-padded `MM:SS` timecode.
 */
export function formatTimecode(frame: number, fps: number): string {
  if (!Number.isFinite(frame) || !Number.isFinite(fps) || fps <= 0) {
    return '00:00'
  }
  const safeSeconds = Math.max(0, Math.floor(frame / fps))
  const minutes = Math.floor(safeSeconds / 60)
  const seconds = safeSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/**
 * Computes a clamped 0..100 progress percentage for the timeline scrubber bar.
 */
export function getTimelineProgressPercent(frame: number, totalFrames: number): number {
  if (!Number.isFinite(frame) || !Number.isFinite(totalFrames) || totalFrames <= 1) {
    return 0
  }
  const maxFrame = totalFrames - 1
  const clamped = Math.min(maxFrame, Math.max(0, frame))
  return (clamped / maxFrame) * 100
}
