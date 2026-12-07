import { memo, type CSSProperties, type ReactElement } from 'react'
import { DownloadSimple, GitBranch } from '@phosphor-icons/react'
import { EXTERNAL_URLS } from '../types'
import { getSafeExternalUrl } from '../utils/parsers'
import { BrandMark } from './BrandMark'

const BORDER_SUBTLE_STYLE: CSSProperties = { borderColor: 'var(--border-subtle)' }
const FOOTER_ROW_STYLE: CSSProperties = {
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)'
}
const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }

const RELEASES_URL = getSafeExternalUrl(EXTERNAL_URLS.releases) ?? EXTERNAL_URLS.releases
const REPO_URL = getSafeExternalUrl(EXTERNAL_URLS.repo) ?? EXTERNAL_URLS.repo

/** Final Windows portable download CTA band and Studio Reading footer. */
export const DownloadFooter = memo(function DownloadFooter(): ReactElement {
  return (
    <footer
      className="mx-auto w-full max-w-7xl border-t px-4 pt-16 pb-12 sm:px-6 md:pt-20 lg:px-8"
      style={BORDER_SUBTLE_STYLE}
    >
      <div className="surface-card rounded-2xl p-8 md:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[54ch]">
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={TEXT_PRIMARY_STYLE}
            >
              Ready for faster daily capture?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed" style={TEXT_SECONDARY_STYLE}>
              Download the Windows 10/11 x64 portable .exe from GitHub Releases. No installer or
              account required.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-11 px-5 text-sm"
            >
              <DownloadSimple size={16} weight="light" className="shrink-0" aria-hidden="true" />
              <span>Download for Windows</span>
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-11 px-4 text-sm"
            >
              <GitBranch size={16} weight="light" className="shrink-0" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className="mt-10 flex flex-col items-start justify-between gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center"
        style={FOOTER_ROW_STYLE}
      >
        <div className="flex items-center gap-2.5">
          <BrandMark size={22} />
          <span className="font-semibold" style={TEXT_PRIMARY_STYLE}>
            KlipStash
          </span>
          <span className="hidden sm:inline" style={TEXT_MUTED_STYLE}>
            Local-first Windows visual research vault
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] hover:underline"
          >
            GitHub Releases
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] hover:underline"
          >
            Source Repository
          </a>
        </div>
      </div>
    </footer>
  )
})
