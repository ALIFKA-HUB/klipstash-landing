import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  type ReactElement
} from 'react'
import {
  ArrowCounterClockwise,
  ArrowUpRight,
  Check,
  Copy,
  Image,
  MagnifyingGlass,
  Paperclip,
  Plus,
  PushPin,
  Sparkle,
  Stack,
  Trash,
  Tray,
  Warning,
  X
} from '@phosphor-icons/react'
import {
  CAPTURE_PRESETS,
  DEMO_SCREENSHOT_ATTACHMENT,
  KNOWN_LINK_ENRICHMENTS,
  createInitialDemoNotes
} from '../data/demoNotes'
import { Z_INDEX, type CapturePreset, type DemoNote, type NoteAttachment, type VaultView } from '../types'
import {
  computeVaultCounts,
  createPlaygroundNote,
  extractInlineTags,
  extractUrls,
  filterNotes,
  findDuplicateLinkMatches,
  formatBytes,
  formatRelativeTime,
  getSafeImageSrc
} from '../utils/parsers'
import { BrandMark } from './BrandMark'
import { DoubleBezel } from './DoubleBezel'
import { SmartLinkCard } from './SmartLinkCard'
import { SourceBadge } from './SourceBadge'

export interface QuickCapturePlaygroundProps {
  className?: string
}

interface PendingUndo {
  note: DemoNote
  index: number
}

interface ToastState {
  id: number
  message: string
  undoable: boolean
}

const VIEW_TABS: ReadonlyArray<{ id: VaultView; label: string }> = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'all', label: 'All' },
  { id: 'done', label: 'Done' },
  { id: 'pinned', label: 'Pinned' }
]

const TEXT_PRIMARY: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT: CSSProperties = { color: 'var(--accent-text)' }
const BORDER_SUBTLE: CSSProperties = { borderColor: 'var(--border-subtle)' }
const TAG_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)',
  color: 'var(--text-secondary)'
}
const ACTIVE_TAB_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)',
  borderColor: 'var(--accent)'
}
const INACTIVE_TAB_STYLE: CSSProperties = {
  backgroundColor: 'transparent',
  color: 'var(--text-secondary)',
  borderColor: 'var(--border-subtle)'
}
const PIN_ACTIVE_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}
const DUPLICATE_BANNER_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  borderColor: 'var(--accent)'
}
const DANGER_TEXT_STYLE: CSSProperties = { color: 'var(--danger)' }
const CHROME_BAR_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-canvas)',
  borderColor: 'var(--border-subtle)'
}
const COMMAND_DECK_STYLE: CSSProperties = {
  borderColor: 'var(--border-subtle)',
  backgroundImage:
    'radial-gradient(ellipse 68% 92% at 50% 0%, var(--accent-soft) 0%, transparent 74%)'
}
const PRESET_CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-canvas)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)'
}
const WINDOW_DOT_STYLE: CSSProperties = { backgroundColor: 'var(--border-strong)' }

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tagName = target.tagName
  return (
    tagName === 'INPUT' ||
    tagName === 'TEXTAREA' ||
    tagName === 'SELECT' ||
    target.isContentEditable
  )
}

function getDisplayBody(body: string): string {
  const lines = body
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !/^https?:\/\/\S+$/i.test(line))
  return lines.join('\n') || body
}

interface PlaygroundNoteCardProps {
  note: DemoNote
  selected: boolean
  copied: boolean
  onSelect: (noteId: string) => void
  onToggleDone: (noteId: string) => void
  onTogglePin: (noteId: string) => void
  onCopy: (note: DemoNote) => void
  onDelete: (noteId: string) => void
  onTagClick: (tag: string) => void
}

const PlaygroundNoteCard = memo(function PlaygroundNoteCard({
  note,
  selected,
  copied,
  onSelect,
  onToggleDone,
  onTogglePin,
  onCopy,
  onDelete,
  onTagClick
}: PlaygroundNoteCardProps): ReactElement {
  const imageAttachments = note.attachments.filter((att) => att.kind === 'image')
  const fileAttachments = note.attachments.filter((att) => att.kind === 'file')
  const heroImage = imageAttachments[0] ?? null
  const heroSrc = heroImage ? getSafeImageSrc(heroImage.previewUrl) : null
  const extraImagesCount = Math.max(0, imageAttachments.length - 1)
  const visibleLinks = note.links.slice(0, 2)
  const extraLinksCount = Math.max(0, note.links.length - 2)
  const visibleTags = note.tags.slice(0, 2)
  const extraTagsCount = Math.max(0, note.tags.length - 2)
  const displayBody = getDisplayBody(note.body)

  const handleOpen = useCallback((): void => {
    onSelect(note.id)
  }, [note.id, onSelect])

  const handleDoneClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>): void => {
      e.stopPropagation()
      onToggleDone(note.id)
    },
    [note.id, onToggleDone]
  )

  const handlePinClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>): void => {
      e.stopPropagation()
      onTogglePin(note.id)
    },
    [note.id, onTogglePin]
  )

  const handleCopyClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>): void => {
      e.stopPropagation()
      onCopy(note)
    },
    [note, onCopy]
  )

  const handleDeleteClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>): void => {
      e.stopPropagation()
      onDelete(note.id)
    },
    [note.id, onDelete]
  )

  return (
    <article
      onClick={handleOpen}
      className="playground-masonry-item cursor-pointer rounded-2xl border p-5 transition-colors sm:p-6"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: selected ? 'var(--accent)' : 'var(--border-subtle)',
        boxShadow: selected ? '0 0 0 1px var(--accent)' : undefined
      }}
    >
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {note.links[0] ? (
            <SourceBadge source={note.links[0].source} compact />
          ) : (
            <span className="kbd-cap">Note</span>
          )}
          {note.status === 'done' ? (
            <span className="font-mono-meta text-[11px]" style={TEXT_MUTED}>
              Done
            </span>
          ) : null}
          {note.pinned ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium" style={ACCENT_TEXT}>
              <PushPin size={11} weight="light" />
              Pinned
            </span>
          ) : null}
        </div>
        <span className="font-mono-meta shrink-0 text-[11px]" style={TEXT_MUTED}>
          {formatRelativeTime(note.createdAt)}
        </span>
      </div>

      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open note in detail drawer"
        className="block w-full rounded-lg text-left"
      >
        {heroSrc ? (
          <div className="mb-2.5">
            <img
              src={heroSrc}
              alt={heroImage?.originalName ?? 'Captured screenshot'}
              loading="lazy"
              className="h-32 w-full rounded-lg border object-cover"
              style={BORDER_SUBTLE}
            />
            {extraImagesCount > 0 || fileAttachments.length > 0 ? (
              <div
                className="font-mono-meta mt-1.5 flex flex-wrap items-center gap-2 text-[11px]"
                style={TEXT_MUTED}
              >
                {extraImagesCount > 0 ? <span>+{extraImagesCount} more images</span> : null}
                {fileAttachments.slice(0, 1).map((file) => (
                  <span
                    key={file.id}
                    className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5"
                    style={TAG_STYLE}
                  >
                    <Paperclip size={10} weight="light" />
                    {file.originalName}
                  </span>
                ))}
                {fileAttachments.length > 1 ? (
                  <span>+{fileAttachments.length - 1} files</span>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        <p
          className="line-clamp-4 whitespace-pre-line text-[13px] leading-relaxed"
          style={TEXT_PRIMARY}
        >
          {displayBody}
        </p>
      </button>

      {visibleLinks.length > 0 ? (
        <div className="mt-3.5 space-y-2.5">
          {visibleLinks.map((link) => (
            <SmartLinkCard key={link.id} link={link} compact />
          ))}
          {extraLinksCount > 0 ? (
            <div className="font-mono-meta text-[11px]" style={TEXT_MUTED}>
              +{extraLinksCount} more links
            </div>
          ) : null}
        </div>
      ) : null}

      {visibleTags.length > 0 ? (
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          {visibleTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onTagClick(tag)
              }}
              className="font-mono-meta rounded-full px-2.5 py-0.5 text-[11px] transition-colors hover:opacity-90"
              style={TAG_STYLE}
            >
              #{tag}
            </button>
          ))}
          {extraTagsCount > 0 ? (
            <span className="font-mono-meta text-[11px]" style={TEXT_MUTED}>
              +{extraTagsCount}
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        className="mt-4 flex items-center justify-between gap-2 border-t pt-3.5"
        style={BORDER_SUBTLE}
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDoneClick}
            aria-label={note.status === 'done' ? 'Move note back to Inbox' : 'Mark note Done'}
            title={note.status === 'done' ? 'Move to Inbox' : 'Mark Done'}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors"
            style={note.status === 'done' ? ACTIVE_TAB_STYLE : TAG_STYLE}
          >
            {note.status === 'done' ? (
              <>
                <ArrowCounterClockwise size={12} weight="light" />
                <span>Inbox</span>
              </>
            ) : (
              <>
                <Check size={12} weight="light" />
                <span>Done</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyClick}
            aria-label={note.links[0] ? 'Copy primary link URL' : 'Copy note text'}
            title={note.links[0] ? 'Copy primary URL' : 'Copy note text'}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors"
            style={copied ? ACTIVE_TAB_STYLE : TAG_STYLE}
          >
            {copied ? (
              <>
                <Check size={12} weight="light" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} weight="light" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePinClick}
            aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
            title={note.pinned ? 'Unpin' : 'Pin'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full opacity-75 transition-opacity hover:opacity-100"
            style={note.pinned ? PIN_ACTIVE_STYLE : TAG_STYLE}
          >
            <PushPin size={12} weight="light" />
          </button>
          <button
            type="button"
            onClick={handleDeleteClick}
            aria-label="Delete note"
            title="Delete (5s Undo)"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full opacity-75 transition-opacity hover:opacity-100"
            style={TAG_STYLE}
          >
            <Trash size={12} weight="light" />
          </button>
        </div>
      </div>
    </article>
  )
})

interface NoteDetailPanelProps {
  note: DemoNote
  copied: boolean
  onClose: () => void
  onToggleDone: (noteId: string) => void
  onTogglePin: (noteId: string) => void
  onCopy: (note: DemoNote) => void
  onDelete: (noteId: string) => void
}

const NoteDetailPanel = memo(function NoteDetailPanel({
  note,
  copied,
  onClose,
  onToggleDone,
  onTogglePin,
  onCopy,
  onDelete
}: NoteDetailPanelProps): ReactElement {
  return (
    <div
      className="fixed inset-0 flex justify-end lg:static lg:inset-auto lg:block lg:w-[390px] lg:shrink-0"
      style={{ zIndex: Z_INDEX.drawerBackdrop }}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/50 lg:hidden"
      />
      <aside
        role="region"
        aria-label="Note detail preview"
        className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l p-4 lg:h-auto lg:max-w-none lg:overflow-visible lg:rounded-xl lg:border"
        style={{
          zIndex: Z_INDEX.drawerPanel,
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-strong)'
        }}
      >
      <div
        className="flex items-center justify-between gap-2 border-b pb-3"
        style={BORDER_SUBTLE}
      >
        <div className="flex items-center gap-2">
          <span
            className="rounded-md px-2 py-0.5 text-xs font-semibold"
            style={note.status === 'inbox' ? ACTIVE_TAB_STYLE : TAG_STYLE}
          >
            {note.status === 'inbox' ? 'Inbox' : 'Done'}
          </span>
          <span className="font-mono-meta text-[11px]" style={TEXT_MUTED}>
            Saved {formatRelativeTime(note.createdAt)}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail drawer"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md"
          style={TAG_STYLE}
        >
          <X size={14} weight="light" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onToggleDone(note.id)}
          className="btn-secondary h-8 px-2.5 text-xs"
        >
          {note.status === 'done' ? (
            <>
              <ArrowCounterClockwise size={13} weight="light" />
              <span>Move to Inbox</span>
            </>
          ) : (
            <>
              <Check size={13} weight="light" />
              <span>Mark Done</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onCopy(note)}
          className="btn-secondary h-8 px-2.5 text-xs"
        >
          {copied ? (
            <>
              <Check size={13} weight="light" style={ACCENT_TEXT} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} weight="light" />
              <span>{note.links[0] ? 'Copy URL' : 'Copy Text'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onTogglePin(note.id)}
          aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
          className="btn-secondary h-8 px-2.5 text-xs"
          style={note.pinned ? PIN_ACTIVE_STYLE : undefined}
        >
          <PushPin size={13} weight="light" />
          <span>{note.pinned ? 'Pinned' : 'Pin'}</span>
        </button>

        <button
          type="button"
          onClick={() => onDelete(note.id)}
          aria-label="Delete note"
          className="btn-secondary h-8 px-2.5 text-xs"
          style={DANGER_TEXT_STYLE}
        >
          <Trash size={13} weight="light" />
          <span>Delete</span>
        </button>
      </div>

      <div className="mt-4 space-y-4">
        <p
          className="whitespace-pre-line text-sm leading-relaxed"
          style={TEXT_PRIMARY}
        >
          {note.body}
        </p>

        {note.attachments.length > 0 ? (
          <div className="space-y-2.5">
            {note.attachments.map((att) => {
              const safeImg = att.kind === 'image' ? getSafeImageSrc(att.previewUrl) : null
              if (safeImg) {
                return (
                  <figure key={att.id} className="space-y-1.5">
                    <img
                      src={safeImg}
                      alt={att.originalName}
                      className="w-full rounded-lg border object-cover"
                      style={BORDER_SUBTLE}
                    />
                    <figcaption
                      className="font-mono-meta flex items-center justify-between text-[11px]"
                      style={TEXT_MUTED}
                    >
                      <span className="truncate">{att.originalName}</span>
                      <span>{formatBytes(att.sizeBytes)}</span>
                    </figcaption>
                  </figure>
                )
              }
              return (
                <div
                  key={att.id}
                  className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <span className="flex min-w-0 items-center gap-2 font-medium" style={TEXT_PRIMARY}>
                    <Paperclip size={13} weight="light" style={ACCENT_TEXT} />
                    <span className="truncate">{att.originalName}</span>
                  </span>
                  <span className="font-mono-meta shrink-0 text-[11px]" style={TEXT_MUTED}>
                    {formatBytes(att.sizeBytes)}
                  </span>
                </div>
              )
            })}
          </div>
        ) : null}

        {note.links.length > 0 ? (
          <div className="space-y-2">
            {note.links.map((link) => (
              <SmartLinkCard key={link.id} link={link} />
            ))}
          </div>
        ) : null}

        {note.tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-meta rounded-md px-2 py-0.5 text-[11px]"
                style={TAG_STYLE}
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      </aside>
    </div>
  )
})

/** Interactive in-browser Spotlight Quick Capture and Mini Masonry Vault playground. */
export function QuickCapturePlayground({
  className = ''
}: QuickCapturePlaygroundProps): ReactElement {
  const [notes, setNotes] = useState<DemoNote[]>(() => createInitialDemoNotes())
  const [captureOpen, setCaptureOpen] = useState<boolean>(true)
  const [capturePinned, setCapturePinned] = useState<boolean>(false)
  const [draft, setDraft] = useState<string>('')
  const [stagedAttachment, setStagedAttachment] = useState<NoteAttachment | null>(null)
  const [captureError, setCaptureError] = useState<string | null>(null)
  const [view, setView] = useState<VaultView>('inbox')
  const [query, setQuery] = useState<string>('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null)
  const [pendingUndo, setPendingUndo] = useState<PendingUndo | null>(null)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [isDirty, setIsDirty] = useState<boolean>(false)

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const toastIdRef = useRef<number>(0)
  const notesRef = useRef<DemoNote[]>(notes)
  notesRef.current = notes

  const detectedUrls = useMemo(() => extractUrls(draft), [draft])
  const detectedTags = useMemo(() => extractInlineTags(draft), [draft])
  const duplicateMatches = useMemo(() => findDuplicateLinkMatches(draft, notes), [draft, notes])
  const counts = useMemo(() => computeVaultCounts(notes), [notes])
  const filteredNotes = useMemo(
    () => filterNotes(notes, { view, query, source: null, tag: activeTag }),
    [notes, view, query, activeTag]
  )
  const selectedNote = useMemo(
    () => notes.find((item) => item.id === selectedNoteId) ?? null,
    [notes, selectedNoteId]
  )

  const showToast = useCallback((message: string, undoable: boolean = false): void => {
    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, message, undoable })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const duration = toast.undoable ? 5000 : 2400
    const timer = window.setTimeout(() => {
      setToast(null)
      if (toast.undoable) {
        setPendingUndo(null)
      }
    }, duration)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!copiedNoteId) return undefined
    const timer = window.setTimeout(() => {
      setCopiedNoteId(null)
    }, 1600)
    return () => window.clearTimeout(timer)
  }, [copiedNoteId])

  const focusCapture = useCallback((): void => {
    setCaptureOpen(true)
    window.requestAnimationFrame(() => {
      textareaRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent): void => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'Space') {
        e.preventDefault()
        focusCapture()
        return
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isEditableElement(e.target)) {
        e.preventDefault()
        focusCapture()
        return
      }
      if (e.key === 'Escape') {
        if (selectedNoteId) {
          setSelectedNoteId(null)
        } else if (captureOpen && !capturePinned && document.activeElement === textareaRef.current) {
          textareaRef.current?.blur()
        }
      }
    }
    window.addEventListener('keydown', onGlobalKeyDown)
    return () => window.removeEventListener('keydown', onGlobalKeyDown)
  }, [captureOpen, capturePinned, focusCapture, selectedNoteId])

  const handleApplyPreset = useCallback(
    (preset: CapturePreset): void => {
      setDraft(preset.body)
      setStagedAttachment(preset.attachment ?? null)
      setCaptureError(null)
      focusCapture()
    },
    [focusCapture]
  )

  const handleToggleSampleAttachment = useCallback((): void => {
    setStagedAttachment((prev) => (prev ? null : DEMO_SCREENSHOT_ATTACHMENT))
    setCaptureError(null)
  }, [])

  const handleSave = useCallback((): void => {
    const trimmed = draft.trim()
    if (!trimmed && !stagedAttachment) {
      setCaptureError('Type a note, paste a URL, or pick a preset chip below.')
      textareaRef.current?.focus()
      return
    }
    const created = createPlaygroundNote({
      body: trimmed || 'Captured visual screenshot clip',
      attachments: stagedAttachment ? [stagedAttachment] : [],
      knownEnrichments: KNOWN_LINK_ENRICHMENTS
    })
    setNotes((prev) => [created, ...prev])
    setDraft('')
    setStagedAttachment(null)
    setCaptureError(null)
    setActiveTag(null)
    setQuery('')
    setView((prev) => (prev === 'done' || prev === 'pinned' ? 'inbox' : prev))
    setSelectedNoteId(created.id)
    setIsDirty(true)
    showToast('Saved to Inbox')
  }, [draft, showToast, stagedAttachment])

  const handleTextareaKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLTextAreaElement>): void => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        handleSave()
      }
    },
    [handleSave]
  )

  const handleOpenExisting = useCallback(
    (noteId: string): void => {
      const target = notesRef.current.find((item) => item.id === noteId)
      if (!target) return
      if (target.status === 'done') {
        setView((prev) => (prev === 'inbox' ? 'all' : prev))
      }
      setQuery('')
      setActiveTag(null)
      setSelectedNoteId(noteId)
      showToast('Opened existing note')
    },
    [showToast]
  )

  const handleToggleDone = useCallback(
    (noteId: string): void => {
      setNotes((prev) =>
        prev.map((item) =>
          item.id === noteId
            ? {
                ...item,
                status: item.status === 'inbox' ? 'done' : 'inbox',
                updatedAt: Date.now()
              }
            : item
        )
      )
      setIsDirty(true)
      showToast('Updated triage status')
    },
    [showToast]
  )

  const handleTogglePin = useCallback(
    (noteId: string): void => {
      setNotes((prev) =>
        prev.map((item) =>
          item.id === noteId ? { ...item, pinned: !item.pinned, updatedAt: Date.now() } : item
        )
      )
      setIsDirty(true)
    },
    []
  )

  const handleCopy = useCallback(
    (note: DemoNote): void => {
      const textToCopy = note.links[0]?.url ?? note.body
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(textToCopy).catch(() => {
          // Clipboard permissions may be blocked in headless or restricted contexts.
        })
      }
      setCopiedNoteId(note.id)
      showToast(note.links[0] ? 'Copied primary URL' : 'Copied note text')
    },
    [showToast]
  )

  const handleDelete = useCallback(
    (noteId: string): void => {
      const current = notesRef.current
      const index = current.findIndex((item) => item.id === noteId)
      if (index === -1) return
      const target = current[index]
      setPendingUndo({ note: target, index })
      setNotes((prev) => prev.filter((item) => item.id !== noteId))
      setSelectedNoteId((prev) => (prev === noteId ? null : prev))
      setIsDirty(true)
      showToast('Note deleted', true)
    },
    [showToast]
  )

  const handleUndoDelete = useCallback((): void => {
    if (!pendingUndo) return
    const { note, index } = pendingUndo
    setNotes((prev) => {
      if (prev.some((item) => item.id === note.id)) return prev
      const next = [...prev]
      const insertAt = Math.min(index, next.length)
      next.splice(insertAt, 0, note)
      return next
    })
    setPendingUndo(null)
    showToast('Note restored')
  }, [pendingUndo, showToast])

  const handleResetDemo = useCallback((): void => {
    setNotes(createInitialDemoNotes())
    setDraft('')
    setStagedAttachment(null)
    setCaptureError(null)
    setView('inbox')
    setQuery('')
    setActiveTag(null)
    setSelectedNoteId(null)
    setPendingUndo(null)
    setIsDirty(false)
    showToast('Playground reset')
  }, [showToast])

  const handleTagClick = useCallback((tag: string): void => {
    setActiveTag((prev) => (prev === tag ? null : tag))
    setView('all')
  }, [])

  const stagedImageSrc = stagedAttachment ? getSafeImageSrc(stagedAttachment.previewUrl) : null
  const primaryDuplicate = duplicateMatches[0] ?? null

  return (
    <>
      <DoubleBezel className={className} coreClassName="overflow-hidden">
        {/* Minimalist Window Chrome Strip */}
        <div
          className="flex items-center justify-between gap-4 border-b px-6 py-4 sm:px-8"
          style={CHROME_BAR_STYLE}
        >
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 sm:inline-flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full" style={WINDOW_DOT_STYLE} />
              <span className="h-2.5 w-2.5 rounded-full" style={WINDOW_DOT_STYLE} />
              <span className="h-2.5 w-2.5 rounded-full" style={WINDOW_DOT_STYLE} />
            </span>
            <span className="text-xs font-semibold tracking-tight sm:text-[13px]" style={TEXT_PRIMARY}>
              KlipStash Workspace
            </span>
          </div>

          <span className="kbd-cap">Ctrl+Shift+Space</span>
        </div>

        {/* Calm Centered Spotlight Quick Capture Stage */}
        <div className="border-b px-5 py-8 sm:px-10 sm:py-12" style={COMMAND_DECK_STYLE}>
          <div className="mx-auto w-full max-w-3xl">
            {captureOpen ? (
              <div className="spotlight-glass rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <BrandMark size={20} />
                    <span className="text-sm font-semibold tracking-tight" style={TEXT_PRIMARY}>
                      Spotlight Quick Capture
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCapturePinned((prev) => !prev)}
                      aria-pressed={capturePinned}
                      aria-label={capturePinned ? 'Unpin quick capture window' : 'Pin quick capture window'}
                      title={capturePinned ? 'Pinned on top' : 'Pin window'}
                      className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-xs font-medium transition-colors"
                      style={capturePinned ? PIN_ACTIVE_STYLE : TAG_STYLE}
                    >
                      <PushPin size={12} weight="light" />
                      <span className="hidden sm:inline">{capturePinned ? 'Pinned' : 'Pin'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCaptureOpen(false)}
                      aria-label="Hide Spotlight Quick Capture"
                      title="Hide popup"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                      style={TAG_STYLE}
                    >
                      <X size={13} weight="light" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="playground-capture-input" className="sr-only">
                    Paste any GitHub, Threads, X, or YouTube URL, quote, or #tags
                  </label>
                  <textarea
                    ref={textareaRef}
                    id="playground-capture-input"
                    rows={3}
                    value={draft}
                    onChange={(e) => {
                      setDraft(e.target.value)
                      if (captureError) setCaptureError(null)
                    }}
                    onKeyDown={handleTextareaKeyDown}
                    placeholder="Paste https://github.com/vercel/ai or type a quick note with #tags..."
                    className="w-full resize-y rounded-xl border px-4 py-3.5 text-sm leading-relaxed placeholder:text-[var(--text-secondary)]"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: captureError ? 'var(--danger)' : 'var(--border-strong)',
                      color: 'var(--text-primary)'
                    }}
                  />
                  {captureError ? (
                    <p className="mt-2 text-xs font-medium" style={DANGER_TEXT_STYLE} role="alert">
                      {captureError}
                    </p>
                  ) : null}
                </div>

                {primaryDuplicate ? (
                  <div
                    className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
                    style={DUPLICATE_BANNER_STYLE}
                    role="status"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Warning
                        size={15}
                        weight="light"
                        className="shrink-0"
                        style={ACCENT_TEXT}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold" style={TEXT_PRIMARY}>
                          Already saved {primaryDuplicate.relativeAge}
                        </p>
                        <p className="font-mono-meta truncate text-[11px]" style={TEXT_SECONDARY}>
                          {primaryDuplicate.normalizedUrl}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenExisting(primaryDuplicate.noteId)}
                      className="btn-secondary h-8 px-3 text-xs"
                    >
                      <span>Open Existing</span>
                      <ArrowUpRight size={13} weight="light" />
                    </button>
                  </div>
                ) : null}

                {detectedUrls.length > 0 || detectedTags.length > 0 || stagedAttachment ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {detectedUrls.map((item) => (
                      <SourceBadge key={item.normalizedUrl} source={item.source} compact />
                    ))}
                    {detectedTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-meta rounded-full px-2.5 py-0.5 text-[11px]"
                        style={TAG_STYLE}
                      >
                        #{tag}
                      </span>
                    ))}
                    {stagedAttachment ? (
                      <div
                        className="inline-flex items-center gap-2 rounded-full border py-1 pr-1.5 pl-2 text-xs"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-strong)'
                        }}
                      >
                        {stagedImageSrc ? (
                          <img
                            src={stagedImageSrc}
                            alt={stagedAttachment.originalName}
                            className="h-5 w-8 rounded-full object-cover"
                          />
                        ) : null}
                        <span className="font-mono-meta text-[11px]" style={TEXT_PRIMARY}>
                          {stagedAttachment.originalName}
                        </span>
                        <button
                          type="button"
                          onClick={() => setStagedAttachment(null)}
                          aria-label="Remove staged attachment"
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full"
                          style={TEXT_MUTED}
                        >
                          <X size={12} weight="light" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <div
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={BORDER_SUBTLE}
                >
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleToggleSampleAttachment}
                      className="btn-secondary h-9 px-3.5 text-xs"
                    >
                      <Image size={14} weight="light" />
                      <span>{stagedAttachment ? 'Remove Screenshot' : 'Attach Screenshot'}</span>
                    </button>
                    <span className="kbd-cap hidden sm:inline-block">Ctrl+Enter to save</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSave}
                    className="btn-primary h-9 px-4 text-xs"
                  >
                    <Plus size={14} weight="light" />
                    <span>{primaryDuplicate ? 'Save Anyway' : 'Save to Inbox'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-6 py-4"
                style={PRESET_CHIP_STYLE}
              >
                <div className="flex items-center gap-2.5 text-sm" style={TEXT_SECONDARY}>
                  <BrandMark size={20} />
                  <span>Quick Capture hidden. Press</span>
                  <span className="kbd-cap">Ctrl+Shift+Space</span>
                  <span>or</span>
                  <span className="kbd-cap">/</span>
                  <span>to summon.</span>
                </div>
                <button type="button" onClick={focusCapture} className="btn-primary h-9 px-4 text-xs">
                  Open Capture
                </button>
              </div>
            )}

            {/* Quiet single-row preset strip */}
            <div
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
              role="group"
              aria-label="Try capture presets"
            >
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium"
                style={TEXT_MUTED}
              >
                <Sparkle size={12} weight="light" style={ACCENT_TEXT} />
                <span>Try:</span>
              </span>
              {CAPTURE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  title={preset.hint}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  style={PRESET_CHIP_STYLE}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Live Mini Masonry Vault Deck */}
        <div className="relative px-5 py-8 sm:px-10 sm:py-12">
          <div
            className="flex flex-col gap-4 border-b pb-6 md:flex-row md:items-center md:justify-between"
            style={BORDER_SUBTLE}
          >
            <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Vault views">
              {VIEW_TABS.map((tab) => {
                const isActive = view === tab.id
                const count = counts[tab.id]
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setView(tab.id)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    style={isActive ? ACTIVE_TAB_STYLE : INACTIVE_TAB_STYLE}
                  >
                    {tab.id === 'inbox' ? <Tray size={13} weight="light" /> : null}
                    {tab.id === 'all' ? <Stack size={13} weight="light" /> : null}
                    <span>{tab.label}</span>
                    <span className="font-mono-meta text-[11px] opacity-85">{count}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-72 sm:flex-initial">
                <label htmlFor="playground-vault-search" className="sr-only">
                  Search saved vault notes
                </label>
                <MagnifyingGlass
                  size={14}
                  weight="light"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
                  style={TEXT_MUTED}
                />
                <input
                  id="playground-vault-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search notes, @handles, #tags..."
                  className="h-9 w-full rounded-full border pr-8 pl-9 text-xs placeholder:text-[var(--text-secondary)]"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)'
                  }}
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="absolute top-1/2 right-3 -translate-y-1/2"
                    style={TEXT_MUTED}
                  >
                    <X size={13} weight="light" />
                  </button>
                ) : null}
              </div>

              {!captureOpen ? (
                <button
                  type="button"
                  onClick={focusCapture}
                  className="btn-secondary h-9 px-3.5 text-xs"
                >
                  <Plus size={13} weight="light" />
                  <span>Capture</span>
                </button>
              ) : null}

              {isDirty ? (
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="btn-secondary h-9 px-3.5 text-xs"
                >
                  <ArrowCounterClockwise size={12} weight="light" />
                  <span>Reset</span>
                </button>
              ) : null}
            </div>
          </div>

          {activeTag ? (
            <div className="mt-4 flex items-center gap-2 text-xs" style={TEXT_SECONDARY}>
              <span>Filtered by tag:</span>
              <button
                type="button"
                onClick={() => setActiveTag(null)}
                className="font-mono-meta inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px]"
                style={ACTIVE_TAB_STYLE}
              >
                <span>#{activeTag}</span>
                <X size={11} weight="light" />
              </button>
            </div>
          ) : null}

          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1">
              {filteredNotes.length > 0 ? (
                <div className={`playground-masonry ${selectedNote ? 'drawer-open' : ''}`}>
                  {filteredNotes.map((note) => (
                    <PlaygroundNoteCard
                      key={note.id}
                      note={note}
                      selected={note.id === selectedNoteId}
                      copied={note.id === copiedNoteId}
                      onSelect={setSelectedNoteId}
                      onToggleDone={handleToggleDone}
                      onTogglePin={handleTogglePin}
                      onCopy={handleCopy}
                      onDelete={handleDelete}
                      onTagClick={handleTagClick}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="flex flex-col items-center justify-center rounded-2xl border px-6 py-12 text-center"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)'
                  }}
                >
                  <Tray size={22} weight="light" style={TEXT_MUTED} />
                  <p className="mt-3 text-sm font-semibold" style={TEXT_PRIMARY}>
                    {query || activeTag ? 'No matching notes found' : 'This view is empty'}
                  </p>
                  <p className="mt-1 max-w-[40ch] text-xs leading-relaxed" style={TEXT_SECONDARY}>
                    {query || activeTag
                      ? 'Clear your active filter or switch to All to inspect every saved card.'
                      : 'Capture a preset link above or switch to All to view archived Done items.'}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {query || activeTag ? (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('')
                          setActiveTag(null)
                        }}
                        className="btn-secondary h-8 px-3.5 text-xs"
                      >
                        Clear Filters
                      </button>
                    ) : null}
                    {view !== 'all' ? (
                      <button
                        type="button"
                        onClick={() => setView('all')}
                        className="btn-secondary h-8 px-3.5 text-xs"
                      >
                        Show All Notes
                      </button>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            {selectedNote ? (
              <NoteDetailPanel
                note={selectedNote}
                copied={selectedNote.id === copiedNoteId}
                onClose={() => setSelectedNoteId(null)}
                onToggleDone={handleToggleDone}
                onTogglePin={handleTogglePin}
                onCopy={handleCopy}
                onDelete={handleDelete}
              />
            ) : null}
          </div>
        </div>
      </DoubleBezel>

      {/* Accessible Status Toast with 5-Second Undo Support (rendered outside overflow-hidden stage) */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed right-5 bottom-5 flex justify-end"
        style={{ zIndex: Z_INDEX.toast }}
      >
        {toast ? (
          <div
            className="pointer-events-auto flex items-center gap-3 rounded-full border px-4 py-2.5 text-xs font-medium shadow-lg"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)'
            }}
          >
            <span>{toast.message}</span>
            {toast.undoable && pendingUndo ? (
              <button
                type="button"
                onClick={handleUndoDelete}
                className="font-semibold underline underline-offset-2"
                style={ACCENT_TEXT}
              >
                Undo
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  )
}
