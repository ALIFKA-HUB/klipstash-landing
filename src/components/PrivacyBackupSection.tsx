import { memo, type CSSProperties, type ReactElement } from 'react'
import { Database, FileZip, HardDrives, Monitor, ShieldCheck } from '@phosphor-icons/react'
import { DoubleBezel } from './DoubleBezel'
import { RevealOnScroll } from './RevealOnScroll'
import { SectionEyebrow } from './SectionEyebrow'

const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }
const BORDER_SUBTLE_STYLE: CSSProperties = { borderColor: 'var(--border-subtle)' }
const ICON_WELL_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--accent-text)'
}
const TREE_RAIL_STYLE: CSSProperties = {
  borderColor: 'var(--border-strong)',
  color: 'var(--text-secondary)'
}
const CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-canvas)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)'
}

const ARCHIVE_ENTRIES = [
  { name: 'vault.db', note: 'SQLite WASM database' },
  { name: 'attachments/', note: 'klip-media:// uuid files' },
  { name: 'manifest.json', note: 'schema and archive metadata' }
] as const

const VERIFICATION_CHIPS = ['Atomic Temp-Swap', 'Zip-Slip Guarded', 'Export .md'] as const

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
    icon: FileZip
  },
  {
    id: 'windows',
    title: 'Windows Portable .exe and System Tray',
    body: 'Ships as a single Windows 10/11 x64 portable .exe with quiet system tray residency and a customizable global capture hotkey.',
    icon: Monitor
  }
] as const

/** Split Double-Bezel architectural ledger explaining KlipStash local storage, privacy, and backup guarantees. */
export const PrivacyBackupSection = memo(function PrivacyBackupSection(): ReactElement {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <RevealOnScroll>
            <SectionEyebrow index="04" label="Local-first architecture" />
            <h2
              id="privacy-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
              style={TEXT_PRIMARY_STYLE}
            >
              Your research stays on your disk
            </h2>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed" style={TEXT_SECONDARY_STYLE}>
              No accounts, no cloud sync fees, and zero telemetry. Every note and screenshot lives
              inside a plain local folder you can back up anytime.
            </p>

            <DoubleBezel className="mt-7" coreClassName="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
                  <HardDrives
                    size={16}
                    weight="light"
                    style={ACCENT_TEXT_STYLE}
                    aria-hidden="true"
                  />
                  <span className="font-mono-meta">klipstash-backup.zip</span>
                </div>
                <span className="font-mono-meta text-[10.5px]" style={TEXT_MUTED_STYLE}>
                  1-click portable archive
                </span>
              </div>

              <div
                className="font-mono-meta mt-4 space-y-2.5 border-l pl-4 text-xs"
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

              <div
                className="mt-5 flex flex-wrap items-center gap-1.5 border-t pt-4"
                style={BORDER_SUBTLE_STYLE}
              >
                {VERIFICATION_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="font-mono-meta rounded-full border px-2.5 py-0.5 text-[10.5px]"
                    style={CHIP_STYLE}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </DoubleBezel>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {GUARANTEES.map((item, idx) => {
            const Icon = item.icon
            return (
              <RevealOnScroll key={item.id} delayMs={idx * 65} className="h-full">
                <DoubleBezel as="article" className="h-full" coreClassName="p-6">
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border"
                    style={ICON_WELL_STYLE}
                  >
                    <Icon size={20} weight="light" aria-hidden="true" />
                  </div>
                  <h3
                    className="mt-5 text-base font-semibold tracking-tight"
                    style={TEXT_PRIMARY_STYLE}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed" style={TEXT_SECONDARY_STYLE}>
                    {item.body}
                  </p>
                </DoubleBezel>
              </RevealOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  )
})
