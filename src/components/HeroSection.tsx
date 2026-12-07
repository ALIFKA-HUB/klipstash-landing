import { type CSSProperties, type ReactElement, type ReactNode } from 'react'
import { DownloadSimple, GitBranch } from '@phosphor-icons/react'
import { EXTERNAL_URLS } from '../types'
import { PillExternalLink } from './PillCta'
import { RevealOnScroll } from './RevealOnScroll'
import { SectionEyebrow } from './SectionEyebrow'

export interface HeroSectionProps {
  children: ReactNode
}

const HEADING_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const ACCENT_STYLE: CSSProperties = { color: 'var(--accent)' }
const SUBTEXT_STYLE: CSSProperties = { color: 'var(--text-secondary)' }

/** Spacious centered editorial hero opening into the unified Double-Bezel Desktop Stage. */
export function HeroSection({ children }: HeroSectionProps): ReactElement {
  return (
    <section
      id="top"
      className="mx-auto w-full max-w-7xl px-4 pt-20 pb-28 sm:px-6 sm:pt-24 md:pt-32 md:pb-40 lg:px-8"
    >
      <RevealOnScroll immediate>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <SectionEyebrow
            label="Local-first Windows research vault"
            align="center"
          />

          <h1
            className="mt-8 pb-1 text-4xl font-bold tracking-[-0.035em] leading-[1.05] sm:text-6xl lg:text-[68px]"
            style={HEADING_STYLE}
          >
            Catch fast. <span style={ACCENT_STYLE}>Find anytime.</span>
          </h1>

          <p
            className="mt-7 max-w-[48ch] text-base leading-relaxed sm:text-[18px]"
            style={SUBTEXT_STYLE}
          >
            Press <kbd className="kbd-cap mx-0.5 align-baseline">Ctrl+Shift+Space</kbd> to save
            GitHub repos, Threads quotes, and screenshots into an offline SQLite vault.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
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
      </RevealOnScroll>

      <div id="playground" className="mt-20 scroll-mt-28 sm:mt-24 md:mt-28">
        {children}
      </div>
    </section>
  )
}
