import { useEffect, useRef } from 'react'
import { Code, Image, Link, Note, PushPin, Quotes, YoutubeLogo, Check } from '@phosphor-icons/react'
import type { DemoNote } from '../types'
import { formatRelativeTime } from '../utils/parsers'

interface InboxListProps {
  notes: DemoNote[]
  highlightedNoteId: string | null
  onSelect: (id: string) => void
}

function InboxRow({ note, highlighted, onSelect }: {
  note: DemoNote
  highlighted: boolean
  onSelect: InboxListProps['onSelect']
}) {
  const row = useRef<HTMLButtonElement>(null)
  const link = note.links[0]
  const image = note.attachments.find(item => item.kind === 'image')
  const source = link?.source ?? (image ? 'Screenshot' : 'Note')
  const Icon = source === 'GitHub' ? Code : source === 'Threads' || source === 'X' ? Quotes
    : source === 'YouTube' ? YoutubeLogo : link ? Link : image ? Image : Note
  const firstLine = note.body.trim().split('\n')[0].replace(/^>\s*/, '')
  const title = link?.title || firstLine || image?.originalName || source

  useEffect(() => {
    if (highlighted) row.current?.scrollIntoView({ block: 'nearest' })
  }, [highlighted])

  return (
    <li>
      <button ref={row} type="button" className="inbox-row" data-highlighted={highlighted}
        aria-haspopup="dialog" onClick={() => onSelect(note.id)}>
        <Icon size={20} className="text-[var(--accent-text)]" />
        <strong className="min-w-0 flex-1 truncate font-semibold">{title}</strong>
        {note.pinned && <PushPin aria-label="Pinned" weight="fill" />}
        {note.status === 'done' && <Check aria-label="Done" />}
        <span>{source}</span>
        <time>{formatRelativeTime(note.createdAt)}</time>
      </button>
    </li>
  )
}

export function InboxList({ notes, highlightedNoteId, onSelect }: InboxListProps) {
  return (
    <ul aria-label="Saved clips">
      {notes.map(note => <InboxRow key={note.id} note={note}
        highlighted={highlightedNoteId === note.id} onSelect={onSelect} />)}
    </ul>
  )
}
