import { type CSSProperties, type ReactElement, type ReactNode } from 'react'
import { DownloadSimple, GitBranch } from '@phosphor-icons/react'
import { EXTERNAL_URLS } from '../types'
import { getSafeExternalUrl } from '../utils/parsers'

export interface HeroSectionProps {
  children: ReactNode
}

const HEADING_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const ACCENT_STYLE: CSSProperties = { color: 'var(--accent)' }
const SUBTEXT_STYLE: CSSProperties = { color: 'var(--text-secondary)' }

const RELEASES_URL = getSafeExternalUrl(EXTERNAL_URLS.releases) ?? EXTERNAL_URLS.releases
const REPO_URL = getSafeExternalUrl(EXTERNAL_URLS.repo) ?? EXTERNAL_URLS.repo

/** Asymmetric Studio Reading hero with live Quick Capture Playground centerpiece. */
export function HeroSection({ children }: HeroSectionProps): ReactElement {
  return (
    <section
      id="top"
      className="mx-auto w-full max-w-7xl px-4 pt-10 pb-14 sm:px-6 md:pt-12 md:pb-20 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <h1
            className="pb-1 text-4xl font-bold tracking-tight leading-[1.08] sm:text-5xl lg:text-[54px]"
            style={HEADING_STYLE}
          >
            Catch fast. <span style={ACCENT_STYLE}>Find anytime.</span>
          </h1>
          <p
            className="mt-4 max-w-[54ch] text-base leading-relaxed sm:text-[17px]"
            style={SUBTEXT_STYLE}
          >
            Press <kbd className="kbd-cap mx-0.5 align-baseline">Ctrl+Shift+Space</kbd> to save
            GitHub repos, Threads posts, and screenshots into your local-first Windows vault.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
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

      <div id="playground" className="mt-8 scroll-mt-20 md:mt-10">
        {children}
      </div>
    </section>
  )
}
