import { memo, type CSSProperties, type ReactElement } from 'react'
import { DownloadSimple, GitBranch } from '@phosphor-icons/react'
import { EXTERNAL_URLS } from '../types'
import { getSafeExternalUrl } from '../utils/parsers'
import { BrandMark } from './BrandMark'
import { DoubleBezel } from './DoubleBezel'
import { PillExternalLink } from './PillCta'
import { RevealOnScroll } from './RevealOnScroll'
import { SectionEyebrow } from './SectionEyebrow'

const COMMAND_DECK_STYLE: CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 68% 95% at 88% 15%, var(--accent-soft) 0%, transparent 72%)'
}
const FOOTER_ROW_STYLE: CSSProperties = {
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)'
}
const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }

const RELEASES_URL = getSafeExternalUrl(EXTERNAL_URLS.releases) ?? EXTERNAL_URLS.releases
const REPO_URL = getSafeExternalUrl(EXTERNAL_URLS.repo) ?? EXTERNAL_URLS.repo

/** Final radial-lit Double-Bezel Windows download command deck and architectural colophon. */
export const DownloadFooter = memo(function DownloadFooter(): ReactElement {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <RevealOnScroll>
        <DoubleBezel
          coreClassName="relative overflow-hidden p-9 sm:p-12 md:p-16"
          coreStyle={COMMAND_DECK_STYLE}
        >
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[50ch]">
              <SectionEyebrow index="05" label="Windows 10 and 11 portable" />
              <h2
                className="mt-5 text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
                style={TEXT_PRIMARY_STYLE}
              >
                Ready for faster daily capture?
              </h2>
              <p className="mt-4 text-base leading-relaxed" style={TEXT_SECONDARY_STYLE}>
                Download the Windows 10/11 x64 portable .exe from GitHub Releases. No installer or
                account required.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <PillExternalLink
                href={EXTERNAL_URLS.releases}
                label="Download for Windows"
                variant="primary"
                size="md"
                icon={<DownloadSimple size={15} weight="light" aria-hidden="true" />}
              />
              <PillExternalLink
                href={EXTERNAL_URLS.repo}
                label="View on GitHub"
                variant="secondary"
                size="md"
                icon={<GitBranch size={15} weight="light" aria-hidden="true" />}
              />
            </div>
          </div>
        </DoubleBezel>
      </RevealOnScroll>

      <div
        className="mt-16 flex flex-col items-start justify-between gap-4 border-t pt-8 text-sm sm:flex-row sm:items-center"
        style={FOOTER_ROW_STYLE}
      >
        <div className="flex items-center gap-3">
          <BrandMark size={22} />
          <span className="font-semibold" style={TEXT_PRIMARY_STYLE}>
            KlipStash
          </span>
          <span className="hidden sm:inline" style={TEXT_MUTED_STYLE}>
            Local-first Windows visual research vault
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-[var(--text-primary)] hover:underline"
          >
            GitHub Releases
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-[var(--text-primary)] hover:underline"
          >
            Source Repository
          </a>
        </div>
      </div>
    </footer>
  )
})
