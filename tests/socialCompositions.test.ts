import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  SOCIAL_BEATS,
  SOCIAL_BEAT_DURATIONS,
  SOCIAL_DURATION_FRAMES,
  SOCIAL_FPS,
  SOCIAL_SAFE_ZONES,
  SOCIAL_TRANSITION_FRAMES,
  SQUARE_SIZE,
  VERTICAL_HEIGHT,
  VERTICAL_WIDTH,
  getSocialBeatForFrame,
  getSocialSafeZone,
  getSocialTotalDurationInFrames,
  resolveSocialFormat
} from '../src/remotion/social/socialTimeline'

const ROOT = resolve(process.cwd())

describe('Remotion social launch cuts timeline specification', () => {
  it('locks 9:16 vertical (1080x1920) and 1:1 square (1080x1080) at 60fps', () => {
    expect(VERTICAL_WIDTH).toBe(1080)
    expect(VERTICAL_HEIGHT).toBe(1920)
    expect(VERTICAL_WIDTH / VERTICAL_HEIGHT).toBeCloseTo(9 / 16, 6)

    expect(SQUARE_SIZE).toBe(1080)
    expect(SQUARE_SIZE / SQUARE_SIZE).toBe(1)

    expect(SOCIAL_FPS).toBe(60)
    expect(SOCIAL_TRANSITION_FRAMES).toBe(15)
  })

  it('computes exact total duration of 720 frames (12.00s at 60fps) with contiguous beats', () => {
    expect(SOCIAL_BEATS).toHaveLength(3)
    expect(SOCIAL_BEATS[0].startFrame).toBe(0)

    const seenIds = new Set<string>()
    for (let i = 0; i < SOCIAL_BEATS.length; i += 1) {
      const beat = SOCIAL_BEATS[i]
      expect(seenIds.has(beat.id)).toBe(false)
      seenIds.add(beat.id)

      expect(beat.startFrame).toBeGreaterThanOrEqual(0)
      expect(beat.durationInFrames).toBeGreaterThan(SOCIAL_TRANSITION_FRAMES * 2)
      expect(beat.label.length).toBeGreaterThan(0)
      expect(beat.shortLabel.length).toBeGreaterThan(0)
      expect(beat.label).not.toMatch(/[\u2013\u2014]/)
      expect(beat.shortLabel).not.toMatch(/[\u2013\u2014]/)

      if (i > 0) {
        const prev = SOCIAL_BEATS[i - 1]
        const expectedStart =
          prev.startFrame + prev.durationInFrames - SOCIAL_TRANSITION_FRAMES
        expect(beat.startFrame).toBe(expectedStart)
        expect(beat.startFrame).toBeGreaterThan(prev.startFrame)
      }
    }

    const rawDurationSum =
      SOCIAL_BEAT_DURATIONS.hookHotkey +
      SOCIAL_BEAT_DURATIONS.captureGuard +
      SOCIAL_BEAT_DURATIONS.vaultCta

    const total = getSocialTotalDurationInFrames()
    expect(total).toBe(720)
    expect(total).toBe(SOCIAL_DURATION_FRAMES)
    expect(total / SOCIAL_FPS).toBe(12)
    expect(total).toBe(
      rawDurationSum - (SOCIAL_BEATS.length - 1) * SOCIAL_TRANSITION_FRAMES
    )

    const lastBeat = SOCIAL_BEATS[SOCIAL_BEATS.length - 1]
    expect(lastBeat.startFrame + lastBeat.durationInFrames).toBe(total)
  })

  it('resolves active beat accurately across boundary and preview still frames', () => {
    expect(getSocialBeatForFrame(-15).id).toBe('hook-hotkey')
    expect(getSocialBeatForFrame(0).id).toBe('hook-hotkey')
    expect(getSocialBeatForFrame(209).id).toBe('hook-hotkey')
    expect(getSocialBeatForFrame(210).id).toBe('capture-guard')
    expect(getSocialBeatForFrame(340).id).toBe('capture-guard')
    expect(getSocialBeatForFrame(464).id).toBe('capture-guard')
    expect(getSocialBeatForFrame(465).id).toBe('vault-cta')
    expect(getSocialBeatForFrame(719).id).toBe('vault-cta')
  })

  it('enforces HUD-safe padding bounds for both 9:16 portrait and 1:1 square canvases', () => {
    expect(resolveSocialFormat(VERTICAL_WIDTH, VERTICAL_HEIGHT)).toBe('vertical')
    expect(resolveSocialFormat(SQUARE_SIZE, SQUARE_SIZE)).toBe('square')

    const verticalSafe = getSocialSafeZone(VERTICAL_WIDTH, VERTICAL_HEIGHT)
    expect(verticalSafe).toEqual(SOCIAL_SAFE_ZONES.vertical)
    expect(verticalSafe.top).toBeGreaterThanOrEqual(120)
    expect(verticalSafe.bottom).toBeGreaterThanOrEqual(220)
    expect(verticalSafe.left).toBeGreaterThanOrEqual(48)
    expect(verticalSafe.right).toBeGreaterThanOrEqual(48)

    const verticalUsableWidth =
      VERTICAL_WIDTH - verticalSafe.left - verticalSafe.right
    const verticalUsableHeight =
      VERTICAL_HEIGHT - verticalSafe.top - verticalSafe.bottom
    expect(verticalUsableWidth).toBeGreaterThanOrEqual(850)
    expect(verticalUsableHeight).toBeGreaterThanOrEqual(1300)

    const squareSafe = getSocialSafeZone(SQUARE_SIZE, SQUARE_SIZE)
    expect(squareSafe).toEqual(SOCIAL_SAFE_ZONES.square)
    expect(squareSafe.top).toBeGreaterThanOrEqual(48)
    expect(squareSafe.bottom).toBeGreaterThanOrEqual(48)
    expect(squareSafe.left).toBeGreaterThanOrEqual(48)
    expect(squareSafe.right).toBeGreaterThanOrEqual(48)

    const squareUsableWidth = SQUARE_SIZE - squareSafe.left - squareSafe.right
    const squareUsableHeight = SQUARE_SIZE - squareSafe.top - squareSafe.bottom
    expect(squareUsableWidth).toBeGreaterThanOrEqual(880)
    expect(squareUsableHeight).toBeGreaterThanOrEqual(880)
  })
})

describe('Remotion social composition registration and motion hygiene', () => {
  it('registers KlipStashVerticalReel and KlipStashSquareCut inline in Root.tsx Social folder', () => {
    const rootSource = readFileSync(resolve(ROOT, 'src/remotion/Root.tsx'), 'utf8')
    expect(rootSource).toContain('<Folder name="Social">')
    expect(rootSource).toContain('id="KlipStashVerticalReel"')
    expect(rootSource).toContain('width={1080}')
    expect(rootSource).toContain('height={1920}')
    expect(rootSource).toContain('id="KlipStashSquareCut"')
    expect(rootSource).toContain('height={1080}')
    expect(rootSource).toContain('durationInFrames={720}')
    expect(rootSource).toContain('fps={60}')
  })

  it('declares CLI render and preview still scripts for vertical and square cuts in package.json', () => {
    const pkg = JSON.parse(
      readFileSync(resolve(ROOT, 'package.json'), 'utf8')
    ) as { scripts: Record<string, string> }

    expect(pkg.scripts['remotion:render:vertical']).toContain(
      'KlipStashVerticalReel out/klipstash-reel-9x16-1080x1920.mp4'
    )
    expect(pkg.scripts['remotion:render:square']).toContain(
      'KlipStashSquareCut out/klipstash-square-1x1-1080x1080.mp4'
    )
    expect(pkg.scripts['remotion:still:vertical']).toContain(
      'KlipStashVerticalReel out/klipstash-reel-preview.png --frame=340'
    )
    expect(pkg.scripts['remotion:still:square']).toContain(
      'KlipStashSquareCut out/klipstash-square-preview.png --frame=340'
    )
  })

  it('keeps social compositions free of CSS transitions, CSS animations, and em/en-dashes', () => {
    const socialFiles = [
      'src/remotion/social/socialTimeline.ts',
      'src/remotion/social/VerticalCanvas.tsx',
      'src/remotion/social/KlipStashVerticalReel.tsx',
      'src/remotion/social/KlipStashSquareCut.tsx'
    ]

    for (const relPath of socialFiles) {
      const source = readFileSync(resolve(ROOT, relPath), 'utf8')
      expect(source).not.toMatch(/[\u2013\u2014]/)
      expect(source).not.toMatch(/\btransition\s*:/)
      expect(source).not.toMatch(/\banimation\s*:/)
    }
  })
})
