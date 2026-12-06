import { describe, expect, it } from 'vitest'
import {
  FONT_MONO,
  FONT_SANS,
  PAPER_LIGHT_PALETTE,
  REMOTION_THEMES,
  STUDIO_DARK_PALETTE,
  getRemotionTheme,
  getVideoTheme
} from '../src/remotion/theme'
import {
  FILM_CHAPTERS,
  SCENE_DURATIONS,
  TRANSITION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  getChapterForFrame,
  getTotalFilmDurationInFrames
} from '../src/remotion/timeline'

describe('Remotion 1080p60 timeline specification', () => {
  it('locks Full HD 1920x1080 at 60fps with 18-frame transitions', () => {
    expect(VIDEO_WIDTH).toBe(1920)
    expect(VIDEO_HEIGHT).toBe(1080)
    expect(VIDEO_FPS).toBe(60)
    expect(TRANSITION_FRAMES).toBe(18)
  })

  it('defines five contiguous chapters aligned with TransitionSeries overlap math', () => {
    expect(FILM_CHAPTERS).toHaveLength(5)
    expect(FILM_CHAPTERS[0].startFrame).toBe(0)

    const seenIds = new Set<string>()
    for (let i = 0; i < FILM_CHAPTERS.length; i += 1) {
      const chapter = FILM_CHAPTERS[i]
      expect(seenIds.has(chapter.id)).toBe(false)
      seenIds.add(chapter.id)

      expect(chapter.label.length).toBeGreaterThan(0)
      expect(chapter.shortLabel.length).toBeGreaterThan(0)
      expect(chapter.label).not.toMatch(/[\u2013\u2014]/)
      expect(chapter.shortLabel).not.toMatch(/[\u2013\u2014]/)
      expect(chapter.durationInFrames).toBeGreaterThan(TRANSITION_FRAMES * 2)

      if (i > 0) {
        const prev = FILM_CHAPTERS[i - 1]
        const expectedStart = prev.startFrame + prev.durationInFrames - TRANSITION_FRAMES
        expect(chapter.startFrame).toBe(expectedStart)
        expect(chapter.startFrame).toBeGreaterThan(prev.startFrame)
      }
    }
  })

  it('computes exact total film duration of 1080 frames (18.00s at 60fps)', () => {
    const rawDurationSum =
      SCENE_DURATIONS.hotkeyCapture +
      SCENE_DURATIONS.smartCards +
      SCENE_DURATIONS.duplicateGuard +
      SCENE_DURATIONS.vaultTriage +
      SCENE_DURATIONS.localPrivacy

    const total = getTotalFilmDurationInFrames()
    expect(total).toBe(1080)
    expect(total / VIDEO_FPS).toBe(18)
    expect(total).toBe(rawDurationSum - (FILM_CHAPTERS.length - 1) * TRANSITION_FRAMES)

    const lastChapter = FILM_CHAPTERS[FILM_CHAPTERS.length - 1]
    expect(lastChapter.startFrame + lastChapter.durationInFrames).toBe(total)
  })

  it('resolves active chapter accurately across all boundary frames', () => {
    expect(getChapterForFrame(-10).id).toBe('hotkey-capture')
    expect(getChapterForFrame(0).id).toBe('hotkey-capture')
    expect(getChapterForFrame(197).id).toBe('hotkey-capture')
    expect(getChapterForFrame(198).id).toBe('smart-cards')
    expect(getChapterForFrame(420).id).toBe('duplicate-guard')
    expect(getChapterForFrame(618).id).toBe('vault-triage')
    expect(getChapterForFrame(852).id).toBe('local-privacy')
    expect(getChapterForFrame(1079).id).toBe('local-privacy')
  })
})

describe('Remotion Studio Reading theme palettes', () => {
  it('provides complete dark and light token parity with exact brand hex values', () => {
    expect(getRemotionTheme('dark')).toBe(STUDIO_DARK_PALETTE)
    expect(getRemotionTheme('light')).toBe(PAPER_LIGHT_PALETTE)
    expect(getVideoTheme('dark')).toBe(STUDIO_DARK_PALETTE)
    expect(getVideoTheme('light')).toBe(PAPER_LIGHT_PALETTE)

    expect(STUDIO_DARK_PALETTE.bgCanvas).toBe('#141416')
    expect(STUDIO_DARK_PALETTE.bgSurface).toBe('#1C1C20')
    expect(STUDIO_DARK_PALETTE.bgSubtle).toBe('#242429')
    expect(STUDIO_DARK_PALETTE.borderSubtle).toBe('#2E2E35')
    expect(STUDIO_DARK_PALETTE.textPrimary).toBe('#E8E6E1')
    expect(STUDIO_DARK_PALETTE.textSecondary).toBe('#9F9DA6')
    expect(STUDIO_DARK_PALETTE.accent).toBe('#E09132')

    expect(PAPER_LIGHT_PALETTE.bgCanvas).toBe('#F4F2EC')
    expect(PAPER_LIGHT_PALETTE.bgSurface).toBe('#FBFBF9')
    expect(PAPER_LIGHT_PALETTE.bgSubtle).toBe('#EAE7DF')
    expect(PAPER_LIGHT_PALETTE.borderSubtle).toBe('#DFDCD2')
    expect(PAPER_LIGHT_PALETTE.textPrimary).toBe('#232220')
    expect(PAPER_LIGHT_PALETTE.textSecondary).toBe('#65635D')
    expect(PAPER_LIGHT_PALETTE.accent).toBe('#B86B11')

    const darkKeys = Object.keys(REMOTION_THEMES.dark).sort()
    const lightKeys = Object.keys(REMOTION_THEMES.light).sort()
    expect(darkKeys).toEqual(lightKeys)

    for (const key of darkKeys) {
      const darkVal = REMOTION_THEMES.dark[key as keyof typeof STUDIO_DARK_PALETTE]
      const lightVal = REMOTION_THEMES.light[key as keyof typeof PAPER_LIGHT_PALETTE]
      expect(typeof darkVal).toBe('string')
      expect(darkVal.length).toBeGreaterThan(0)
      expect(typeof lightVal).toBe('string')
      expect(lightVal.length).toBeGreaterThan(0)
    }
  })

  it('uses bundled variable font stacks for offline Studio and CLI rendering', () => {
    expect(FONT_SANS).toContain('Plus Jakarta Sans Variable')
    expect(FONT_MONO).toContain('JetBrains Mono Variable')
  })
})
