import { memo, type CSSProperties, type ReactElement } from 'react'
import { Database, FolderArchive, HardDrive, Monitor, ShieldCheck } from 'lucide-react'

const SECTION_BORDER_STYLE: CSSProperties = { borderColor: 'var(--border-subtle)' }
const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }
const ICON_BADGE_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}
const TREE_RAIL_STYLE: CSSProperties = {
  borderColor: 'var(--border-strong)',
  color: 'var(--text-secondary)'
}

const ARCHIVE_ENTRIES = [
  { name: 'vault.db', note: 'SQLite WASM database' },
  { name: 'attachments/', note: 'klip-media:// uuid files' },
  { name: 'manifest.json', note: 'schema and archive metadata' }
] as const

const GUARANTEES = [
  {
    id: 'sqlite',
    title: 'Local SQLite WASM Engine',
    body: 'Notes, tags, and link metadata persist in vault.db via atomic temporary file swaps, paired with local klip-media:// attachments.',
    icon: Database
  },
  {
    id: 'offline',
    title: 'Zero Accounts, Cloud, or Telemetry',
    body: 'Offline bundled fonts, local search indexing, and an SSRF-guarded link fetcher capped at 5 seconds and 512 KB with zero tracking.',
    icon: ShieldCheck
  },
  {
    id: 'backup',
    title: 'Portable Zip Export and Import',
    body: 'Export your entire vault in one click. Restores validate Zip-Slip paths and SQLite headers before touching live data.',
    icon: FolderArchive
  },
  {
    id: 'windows',
    title: 'Windows Portable .exe and System Tray',
    body: 'Ships as a single Windows 10/11 x64 portable .exe with quiet system tray residency and a customizable global capture hotkey.',
    icon: Monitor
  }
] as const

/** Split architectural ledger explaining KlipStash local storage, privacy, and backup guarantees. */
export const PrivacyBackupSection = memo(function PrivacyBackupSection(): ReactElement {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 border-t px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      style={SECTION_BORDER_STYLE}
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2
            id="privacy-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={TEXT_PRIMARY_STYLE}
          >
            Your research stays on your disk
          </h2>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed" style={TEXT_SECONDARY_STYLE}>
            No accounts, no cloud sync fees, and zero telemetry. Every note and screenshot lives
            inside a plain local folder you can back up anytime.
          </p>

          <div className="surface-subtle mt-6 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
              <HardDrive
                size={15}
                strokeWidth={1.75}
                style={ACCENT_TEXT_STYLE}
                aria-hidden="true"
              />
              <span className="font-mono-meta">klipstash-backup.zip</span>
            </div>
            <div
              className="font-mono-meta mt-3 space-y-2 border-l pl-4 text-xs"
              style={TREE_RAIL_STYLE}
            >
              {ARCHIVE_ENTRIES.map((entry) => (
                <div key={entry.name} className="flex items-center justify-between gap-3">
                  <span style={TEXT_PRIMARY_STYLE}>{entry.name}</span>
                  <span className="text-right" style={TEXT_MUTED_STYLE}>
                    {entry.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {GUARANTEES.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.id} className="surface-card rounded-2xl p-5">
                <div
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                  style={ICON_BADGE_STYLE}
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3
                  className="mt-4 text-base font-semibold tracking-tight"
                  style={TEXT_PRIMARY_STYLE}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={TEXT_SECONDARY_STYLE}>
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
})
