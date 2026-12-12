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

export interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { href: '#playground', label: 'Try it' },
  { href: '#demo-film', label: 'Demo' },
  { href: '#scenarios', label: 'Features' },
  { href: '#privacy', label: 'Privacy' }
] as const

const HEADER_STYLE: CSSProperties = { zIndex: Z_INDEX.mobileMenu + 1 }
const MOBILE_MENU_STYLE: CSSProperties = { zIndex: Z_INDEX.mobileMenu }
const BRAND_LINK_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const BAR_STYLE: CSSProperties = { backgroundColor: 'var(--text-primary)' }

const STAGGER_DELAYS = ['delay-[70ms]', 'delay-[120ms]', 'delay-[170ms]', 'delay-[220ms]'] as const

/** Sticky navigation with a collapsible mobile menu. */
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
    const desktop = window.matchMedia('(min-width: 768px)')
    desktop.addEventListener('change', closeMenu)
    const main = document.getElementById('main-content')
    const footer = document.querySelector('footer')
    if (main) main.inert = true
    if (footer) footer.inert = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav-overlay"]')?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      if (main) main.inert = false
      if (footer) footer.inert = false
      desktop.removeEventListener('change', closeMenu)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen, closeMenu])

  return (
    <>
      <header className="site-header sticky top-0 w-full" style={HEADER_STYLE}>
        <div className="layout flex h-16 items-center justify-between gap-1">
          <a
            href="#top"
            onClick={closeMenu}
            className="inline-flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight"
            style={BRAND_LINK_STYLE}
          >
            <BrandMark size={26} />
            <span>KlipStash</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0 md:flex lg:gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-3 text-[13.5px] font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-0 sm:gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to paper light theme' : 'Switch to obsidian dark theme'
              }
              title={theme === 'dark' ? 'Paper Light mode' : 'Obsidian Dark mode'}
              className="btn-secondary h-11 w-11 p-0"
            >
              {theme === 'dark' ? (
                <Sun size={16} weight="light" aria-hidden="true" />
              ) : (
                <Moon size={16} weight="light" aria-hidden="true" />
              )}
            </button>

            <a className="nav-download" href={EXTERNAL_URLS.releases} aria-label="Download for Windows">
              Download <DownloadSimple size={16} />
            </a>
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="btn-secondary relative h-11 w-11 p-0 md:hidden"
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
        aria-hidden={!menuOpen} inert={!menuOpen}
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

            </a>
          ))}
        </nav>

        <div
          className={`space-y-4 transition-all delay-[260ms] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <a href={EXTERNAL_URLS.releases} className="btn-primary w-full justify-center gap-2">
            Download for Windows <DownloadSimple size={16} />
          </a>
          <p className="font-mono-meta text-center text-[11px]" style={TEXT_MUTED_STYLE}>
            Windows 10/11 x64 Portable .exe · Local SQLite WASM
          </p>
        </div>
      </div>
    </>
  )
})
