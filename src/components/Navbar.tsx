import { memo, type CSSProperties, type ReactElement } from 'react'
import { DownloadSimple, Moon, Sun } from '@phosphor-icons/react'
import { EXTERNAL_URLS, Z_INDEX, type Theme } from '../types'
import { getSafeExternalUrl } from '../utils/parsers'
import { BrandMark } from './BrandMark'

export interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { href: '#playground', label: 'Playground' },
  { href: '#demo-film', label: 'Demo Film' },
  { href: '#scenarios', label: 'Scenarios' },
  { href: '#privacy', label: 'Privacy' }
] as const

const HEADER_STYLE: CSSProperties = { zIndex: Z_INDEX.stickyNav }
const BRAND_LINK_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const RELEASES_URL = getSafeExternalUrl(EXTERNAL_URLS.releases) ?? EXTERNAL_URLS.releases

/** Sticky single-row navigation bar with theme switcher and Windows download CTA. */
export const Navbar = memo(function Navbar({ theme, onToggleTheme }: NavbarProps): ReactElement {
  return (
    <header className="nav-surface sticky top-0 w-full" style={HEADER_STYLE}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold tracking-tight sm:gap-2.5"
          style={BRAND_LINK_STYLE}
        >
          <BrandMark size={26} />
          <span>KlipStash</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to paper light theme' : 'Switch to obsidian dark theme'
            }
            title={theme === 'dark' ? 'Paper Light mode' : 'Obsidian Dark mode'}
            className="btn-secondary h-9 w-9 p-0"
          >
            {theme === 'dark' ? (
              <Sun size={16} weight="light" aria-hidden="true" />
            ) : (
              <Moon size={16} weight="light" aria-hidden="true" />
            )}
          </button>

          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary h-9 px-2.5 text-xs sm:px-3.5 sm:text-sm"
          >
            <DownloadSimple size={14} weight="light" className="shrink-0" aria-hidden="true" />
            <span>Download for Windows</span>
          </a>
        </div>
      </div>
    </header>
  )
})
