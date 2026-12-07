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
const TELEMETRY_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const DOT_STYLE: CSSProperties = { backgroundColor: 'var(--border-strong)' }

const TELEMETRY_SPECS = [
  'Windows 10/11 x64 Portable .exe',
  'Local SQLite WASM',
  'Zero Cloud or Accounts'
] as const

/** Centered Editorial Studio Reading hero leading directly into the Unified Double-Bezel Stage. */
export function HeroSection({ children }: HeroSectionProps): ReactElement {
  return (
    <section
      id="top"
      className="mx-auto w-full max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-12 md:pt-14 md:pb-28 lg:px-8"
    >
      <RevealOnScroll immediate>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <SectionEyebrow
            index="V1.1"
            label="Local-first Windows research vault"
            align="center"
          />

          <h1
            className="mt-5 pb-1 text-4xl font-bold tracking-[-0.035em] leading-[1.05] sm:text-6xl lg:text-[66px]"
            style={HEADING_STYLE}
          >
            Catch fast. <span style={ACCENT_STYLE}>Find anytime.</span>
          </h1>

          <p
            className="mt-4 max-w-[56ch] text-base leading-relaxed sm:text-[17.5px]"
            style={SUBTEXT_STYLE}
          >
            Press <kbd className="kbd-cap mx-0.5 align-baseline">Ctrl+Shift+Space</kbd> anywhere on
            Windows to capture GitHub repos, Threads quotes, and screenshots into an instant
            offline SQLite vault.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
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

          <ul
            aria-label="Core architecture highlights"
            className="font-mono-meta mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11.5px]"
            style={TELEMETRY_STYLE}
          >
            {TELEMETRY_SPECS.map((spec, idx) => (
              <li key={spec} className="inline-flex items-center gap-3">
                <span>{spec}</span>
                {idx < TELEMETRY_SPECS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="inline-block h-1 w-1 rounded-full"
                    style={DOT_STYLE}
                  />
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </RevealOnScroll>

      <div id="playground" className="mt-10 scroll-mt-24 md:mt-12">
        {children}
      </div>
    </section>
  )
}
