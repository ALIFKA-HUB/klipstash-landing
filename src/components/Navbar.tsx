import {
  memo,
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
  type ReactElement
} from 'react'
import { DownloadSimple, Moon, Sun } from '@phosphor-icons/react'
import { EXTERNAL_URLS, Z_INDEX, type Theme } from '../types'
import { BrandMark } from './BrandMark'
import { PillExternalLink } from './PillCta'

export interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { href: '#playground', label: 'Playground', index: '01' },
  { href: '#demo-film', label: 'Demo Film', index: '02' },
  { href: '#scenarios', label: 'Scenarios', index: '03' },
  { href: '#privacy', label: 'Privacy', index: '04' }
] as const

const HEADER_STYLE: CSSProperties = { zIndex: Z_INDEX.stickyNav }
const MOBILE_MENU_STYLE: CSSProperties = { zIndex: Z_INDEX.mobileMenu }
const BRAND_LINK_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const VERSION_PILL_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }
const BAR_STYLE: CSSProperties = { backgroundColor: 'var(--text-primary)' }

const STAGGER_DELAYS = ['delay-[70ms]', 'delay-[120ms]', 'delay-[170ms]', 'delay-[220ms]'] as const

/**
 * Floating Fluid Island Pill Navbar detached from the viewport edge,
 * featuring an accessible theme switcher, Button-in-Button CTA, and
 * a mobile two-line hamburger morph revealing a staggered glass overlay.
 */
export const Navbar = memo(function Navbar({ theme, onToggleTheme }: NavbarProps): ReactElement {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)

  const closeMenu = useCallback((): void => {
    setMenuOpen(false)
  }, [])

  const toggleMenu = useCallback((): void => {
    setMenuOpen((prev) => !prev)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-4 w-full px-4 sm:px-6" style={HEADER_STYLE}>
        <div className="nav-island-glass mx-auto flex h-[54px] max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pr-2 pl-4 sm:h-[58px] sm:gap-4 sm:pr-2.5 sm:pl-5">
          <a
            href="#top"
            onClick={closeMenu}
            className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold tracking-tight sm:gap-2.5"
            style={BRAND_LINK_STYLE}
          >
            <BrandMark size={26} />
            <span>KlipStash</span>
            <span
              className="font-mono-meta hidden rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] lg:inline-flex"
              style={VERSION_PILL_STYLE}
            >
              v1.1
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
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

            <PillExternalLink
              href={EXTERNAL_URLS.releases}
              label="Download for Windows"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              icon={<DownloadSimple size={13} weight="light" aria-hidden="true" />}
            />

            <PillExternalLink
              href={EXTERNAL_URLS.releases}
              label="Download"
              ariaLabel="Download for Windows"
              variant="primary"
              size="sm"
              className="sm:hidden"
              icon={<DownloadSimple size={13} weight="light" aria-hidden="true" />}
            />

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="btn-secondary relative h-9 w-9 p-0 md:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-4 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-[3.5px] rotate-0'
                }`}
                style={BAR_STYLE}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-4 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[3.5px] rotate-0'
                }`}
                style={BAR_STYLE}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile glass navigation overlay with staggered mask reveal */}
      <div
        id="mobile-nav-overlay"
        aria-hidden={!menuOpen}
        className={`mobile-menu-glass fixed inset-0 flex flex-col justify-between px-6 pt-28 pb-10 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={MOBILE_MENU_STYLE}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className={`flex items-baseline justify-between border-b pb-4 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                STAGGER_DELAYS[idx] ?? 'delay-100'
              } ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span
                className="text-3xl font-bold tracking-tight"
                style={TEXT_PRIMARY_STYLE}
              >
                {item.label}
              </span>
              <span className="font-mono-meta text-xs font-semibold" style={ACCENT_TEXT_STYLE}>
                {item.index}
              </span>
            </a>
          ))}
        </nav>

        <div
          className={`space-y-4 transition-all delay-[260ms] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <PillExternalLink
            href={EXTERNAL_URLS.releases}
            label="Download for Windows"
            variant="primary"
            size="md"
            className="w-full justify-between"
            icon={<DownloadSimple size={15} weight="light" aria-hidden="true" />}
          />
          <p className="font-mono-meta text-center text-[11px]" style={TEXT_MUTED_STYLE}>
            Windows 10/11 x64 Portable .exe · Local SQLite WASM
          </p>
        </div>
      </div>
    </>
  )
})
