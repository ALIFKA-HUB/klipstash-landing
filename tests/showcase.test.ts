import { describe, expect, it } from 'vitest'
import {
  FILM_CHAPTERS,
  VIDEO_FPS,
  getTotalFilmDurationInFrames
} from '../src/remotion/timeline'
import {
  formatTimecode,
  getActiveChapterForFrame,
  getTimelineProgressPercent
} from '../src/utils/showcase'

describe('getActiveChapterForFrame', () => {
  it('resolves each chapter across start, mid-scene, and pre-boundary frames', () => {
    const totalFrames = getTotalFilmDurationInFrames()

    expect(getActiveChapterForFrame(0).id).toBe('hotkey-capture')
    expect(getActiveChapterForFrame(100).id).toBe('hotkey-capture')
    expect(getActiveChapterForFrame(FILM_CHAPTERS[1].startFrame - 1).id).toBe('hotkey-capture')

    expect(getActiveChapterForFrame(FILM_CHAPTERS[1].startFrame).id).toBe('smart-cards')
    expect(getActiveChapterForFrame(350).id).toBe('smart-cards')
    expect(getActiveChapterForFrame(FILM_CHAPTERS[2].startFrame - 1).id).toBe('smart-cards')

    expect(getActiveChapterForFrame(FILM_CHAPTERS[2].startFrame).id).toBe('duplicate-guard')
    expect(getActiveChapterForFrame(520).id).toBe('duplicate-guard')
    expect(getActiveChapterForFrame(FILM_CHAPTERS[3].startFrame - 1).id).toBe('duplicate-guard')

    expect(getActiveChapterForFrame(FILM_CHAPTERS[3].startFrame).id).toBe('vault-triage')
    expect(getActiveChapterForFrame(740).id).toBe('vault-triage')
    expect(getActiveChapterForFrame(FILM_CHAPTERS[4].startFrame - 1).id).toBe('vault-triage')

    expect(getActiveChapterForFrame(FILM_CHAPTERS[4].startFrame).id).toBe('local-privacy')
    expect(getActiveChapterForFrame(totalFrames - 1).id).toBe('local-privacy')
  })

  it('clamps negative, fractional, NaN, and out-of-bounds frames safely', () => {
    expect(getActiveChapterForFrame(-25).id).toBe('hotkey-capture')
    expect(getActiveChapterForFrame(Number.NaN).id).toBe('hotkey-capture')
    expect(getActiveChapterForFrame(198.9).id).toBe('smart-cards')
    expect(getActiveChapterForFrame(99999).id).toBe('local-privacy')
  })
})

describe('formatTimecode', () => {
  it('formats 60fps frame counts as zero-padded MM:SS', () => {
    expect(formatTimecode(0, VIDEO_FPS)).toBe('00:00')
    expect(formatTimecode(59, VIDEO_FPS)).toBe('00:00')
    expect(formatTimecode(60, VIDEO_FPS)).toBe('00:01')
    expect(formatTimecode(540, VIDEO_FPS)).toBe('00:09')
    expect(formatTimecode(1080, VIDEO_FPS)).toBe('00:18')
    expect(formatTimecode(3660, VIDEO_FPS)).toBe('01:01')
  })

  it('handles negative frames and invalid fps safely', () => {
    expect(formatTimecode(-120, VIDEO_FPS)).toBe('00:00')
    expect(formatTimecode(180, 0)).toBe('00:00')
    expect(formatTimecode(180, -60)).toBe('00:00')
    expect(formatTimecode(Number.NaN, VIDEO_FPS)).toBe('00:00')
  })
})

describe('getTimelineProgressPercent', () => {
  it('returns clamped 0..100 percentages across timeline bounds', () => {
    expect(getTimelineProgressPercent(0, 1080)).toBe(0)
    expect(getTimelineProgressPercent(1079, 1080)).toBe(100)
    expect(getTimelineProgressPercent(5000, 1080)).toBe(100)
    expect(getTimelineProgressPercent(-10, 1080)).toBe(0)
    expect(getTimelineProgressPercent(540, 1080)).toBeGreaterThan(49)
    expect(getTimelineProgressPercent(540, 1080)).toBeLessThan(51)
  })
})
