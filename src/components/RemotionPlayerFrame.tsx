import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
  type RefObject
} from 'react'
import { Player, type CallbackListener, type PlayerRef } from '@remotion/player'
import { ArrowCounterClockwise, Pause, Play } from '@phosphor-icons/react'
import type { Theme } from '../types'
import { KlipStashLaunchFilm } from '../remotion/KlipStashLaunchFilm'
import {
  FILM_CHAPTERS,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  getTotalFilmDurationInFrames,
  type FilmChapter
} from '../remotion/timeline'
import {
  formatTimecode,
  getActiveChapterForFrame,
  getChapterSeekFrame,
  getTimelineProgressPercent
} from '../utils/showcase'

const TOTAL_FRAMES = getTotalFilmDurationInFrames()
const TOTAL_TIMECODE = formatTimecode(TOTAL_FRAMES, VIDEO_FPS)

const PLAYER_STYLE: CSSProperties = {
  width: '100%',
  aspectRatio: '16 / 9',
  display: 'block'
}

const VIEWPORT_BG_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-canvas)'
}

const CONTROL_BAR_STYLE: CSSProperties = {
  borderTopColor: 'var(--border-subtle)',
  backgroundColor: 'var(--bg-surface)'
}

const SCRUB_TRACK_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)'
}

const TEXT_MUTED_STYLE: CSSProperties = {
  color: 'var(--text-muted)'
}

const TIMECODE_STYLE: CSSProperties = {
  color: 'var(--text-secondary)'
}

const SPEC_BADGE_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)'
}

function readReducedMotionPreference(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface PlayerControlBarProps {
  playerRef: RefObject<PlayerRef | null>
  initialPlaying: boolean
}

/**
 * Isolated frame-subscribed Studio Reading playback & chapter scrubber bar.
 * Keeps 60fps `frameupdate` state localized here so the `<Player>` viewport never re-renders per frame.
 */
const PlayerControlBar = memo(function PlayerControlBar({
  playerRef,
  initialPlaying
}: PlayerControlBarProps): ReactElement {
  const [currentFrame, setCurrentFrame] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(initialPlaying)

  useEffect(() => {
    const player = playerRef.current
    if (!player) return

    const onFrameUpdate: CallbackListener<'frameupdate'> = (event) => {
      setCurrentFrame(event.detail.frame)
    }
    const onPlay: CallbackListener<'play'> = () => {
      setIsPlaying(true)
    }
    const onPause: CallbackListener<'pause'> = () => {
      setIsPlaying(false)
    }
    const onEnded: CallbackListener<'ended'> = () => {
      setIsPlaying(false)
    }

    player.addEventListener('frameupdate', onFrameUpdate)
    player.addEventListener('play', onPlay)
    player.addEventListener('pause', onPause)
    player.addEventListener('ended', onEnded)

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate)
      player.removeEventListener('play', onPlay)
      player.removeEventListener('pause', onPause)
      player.removeEventListener('ended', onEnded)
    }
  }, [playerRef])

  const handleTogglePlay = useCallback((): void => {
    const player = playerRef.current
    if (!player) return
    if (player.isPlaying()) {
      player.pause()
    } else {
      player.play()
    }
  }, [playerRef])

  const handleReplay = useCallback((): void => {
    const player = playerRef.current
    if (!player) return
    player.seekTo(0)
    setCurrentFrame(0)
    player.play()
  }, [playerRef])

  const handleSeekChapter = useCallback(
    (chapter: FilmChapter): void => {
      const player = playerRef.current
      if (!player) return
      const targetFrame = getChapterSeekFrame(chapter)
      player.seekTo(targetFrame)
      setCurrentFrame(targetFrame)
    },
    [playerRef]
  )

  const handleTrackClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      const player = playerRef.current
      if (!player) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width <= 0) return
      const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      const targetFrame = Math.round(ratio * (TOTAL_FRAMES - 1))
      player.seekTo(targetFrame)
      setCurrentFrame(targetFrame)
    },
    [playerRef]
  )

  const activeChapter = getActiveChapterForFrame(currentFrame)
  const progressPercent = getTimelineProgressPercent(currentFrame, TOTAL_FRAMES)
  const currentTimecode = formatTimecode(currentFrame, VIDEO_FPS)

  return (
    <div className="border-t" style={CONTROL_BAR_STYLE}>
      {/* Interactive scrub bar with chapter notch indicators */}
      <button
        type="button"
        onClick={handleTrackClick}
        aria-label="Seek demo film timeline"
        className="group relative block h-2.5 w-full cursor-pointer overflow-hidden focus-visible:outline-offset-[-2px]"
        style={SCRUB_TRACK_STYLE}
      >
        <span
          aria-hidden="true"
          className="block h-full"
          style={{
            width: `${progressPercent}%`,
            backgroundColor: 'var(--accent)'
          }}
        />
        {FILM_CHAPTERS.slice(1).map((chapter) => {
          const leftPct = (chapter.startFrame / TOTAL_FRAMES) * 100
          return (
            <span
              key={chapter.id}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 w-px"
              style={{
                left: `${leftPct}%`,
                backgroundColor: 'var(--bg-canvas)'
              }}
            />
          )
        })}
      </button>

      {/* Controls, 5 chapter jump pills, timecode, and HD format badge */}
      <div className="flex flex-col gap-4 px-5 py-4 sm:px-7 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause product film' : 'Play product film'}
            className="btn-primary h-9 px-4 text-xs sm:text-sm"
          >
            {isPlaying ? (
              <Pause size={14} weight="light" aria-hidden="true" />
            ) : (
              <Play size={14} weight="light" aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay product film from start"
            title="Replay from start"
            className="btn-secondary h-11 w-11 p-0"
          >
            <ArrowCounterClockwise size={14} weight="light" aria-hidden="true" />
          </button>

          <div
            className="font-mono-meta ml-1 flex items-center gap-1.5 text-xs"
            style={TIMECODE_STYLE}
            aria-live="off"
          >
            <span>{currentTimecode}</span>
            <span style={TEXT_MUTED_STYLE}>/</span>
            <span style={TEXT_MUTED_STYLE}>{TOTAL_TIMECODE}</span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Film chapters"
          className="flex flex-wrap items-center gap-2"
        >
          {FILM_CHAPTERS.map((chapter, index) => {
            const isActive = chapter.id === activeChapter.id
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleSeekChapter(chapter)}
                aria-pressed={isActive}
                title={chapter.label}
                className={`showcase-chapter-pill ${isActive ? 'is-active' : ''}`}
              >
                <span className="font-mono-meta opacity-70">{index + 1}</span>
                <span>{chapter.shortLabel}</span>
              </button>
            )
          })}
        </div>

        <div className="hidden items-center xl:flex">
          <span
            className="font-mono-meta rounded-full border px-3 py-1 text-[11px] font-medium whitespace-nowrap"
            style={SPEC_BADGE_STYLE}
          >
            1920x1080 60fps
          </span>
        </div>
      </div>
    </div>
  )
})

export interface RemotionPlayerFrameProps {
  theme: Theme
}

/**
 * Interactive 1080p60 Remotion `<Player>` wrapper synchronized live with the active landing theme.
 * Respects `prefers-reduced-motion: reduce` by pausing initial autoplay while preserving manual Play.
 */
export const RemotionPlayerFrame = memo(function RemotionPlayerFrame({
  theme
}: RemotionPlayerFrameProps): ReactElement {
  const playerRef = useRef<PlayerRef>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    readReducedMotionPreference
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event: MediaQueryListEvent): void => {
      setPrefersReducedMotion(event.matches)
      if (event.matches && playerRef.current?.isPlaying()) {
        playerRef.current.pause()
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  const inputProps = useMemo(() => ({ theme }), [theme])

  return (
    <div className="film-frame" style={VIEWPORT_BG_STYLE}>
      <div className="relative w-full overflow-hidden">
        <Player
          ref={playerRef}
          component={KlipStashLaunchFilm}
          compositionWidth={VIDEO_WIDTH}
          compositionHeight={VIDEO_HEIGHT}
          fps={VIDEO_FPS}
          durationInFrames={TOTAL_FRAMES}
          inputProps={inputProps}
          autoPlay={!prefersReducedMotion}
          showPosterWhenUnplayed={prefersReducedMotion}
          renderPoster={() => (
            <img src={`${import.meta.env.BASE_URL}media/klipstash-poster.png`}
              alt="KlipStash Quick Capture preview" className="h-full w-full object-cover" />
          )}
          initiallyMuted
          loop
          clickToPlay
          style={PLAYER_STYLE}
        />
      </div>

      <PlayerControlBar
        playerRef={playerRef}
        initialPlaying={!prefersReducedMotion}
      />
    </div>
  )
})

export default RemotionPlayerFrame
