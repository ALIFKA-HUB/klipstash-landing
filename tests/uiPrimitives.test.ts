import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AtmosphericBackdrop } from '../src/components/AtmosphericBackdrop'
import { DoubleBezel } from '../src/components/DoubleBezel'
import { createInitialDemoNotes } from '../src/data/demoNotes'
import { InboxList } from '../src/components/InboxList'
import { HeroSection } from '../src/components/HeroSection'
import { QuickCapturePlayground } from '../src/components/QuickCapturePlayground'
import { PrivacyBackupSection } from '../src/components/PrivacyBackupSection'
import { DownloadFooter } from '../src/components/DownloadFooter'
import { RemotionShowcaseSection } from '../src/components/RemotionShowcaseSection'
import { Navbar } from '../src/components/Navbar'
import { PillButton, PillExternalLink } from '../src/components/PillCta'
import { RevealOnScroll } from '../src/components/RevealOnScroll'
import { ScenarioShowcase } from '../src/components/ScenarioShowcase'
import { SectionEyebrow } from '../src/components/SectionEyebrow'

describe('High-end haptic UI primitives', () => {
  it('renders DoubleBezel outer shell and concentric inner core', () => {
    const html = renderToStaticMarkup(
      createElement(DoubleBezel, {
        as: 'article',
        className: 'lg:col-span-7',
        coreClassName: 'p-6',
        children: createElement('p', null, 'Machined card')
      })
    )

    expect(html).toContain('<article')
    expect(html).toContain('data-double-bezel="shell"')
    expect(html).toContain('double-bezel-shell')
    expect(html).toContain('double-bezel-core')
    expect(html).toContain('Machined card')
  })

  it('renders SectionEyebrow index and uppercase label inside a rounded pill', () => {
    const html = renderToStaticMarkup(
      createElement(SectionEyebrow, {
        index: '02',
        label: '1080p60 Product Film',
        align: 'center'
      })
    )

    expect(html).toContain('02')
    expect(html).toContain('1080p60 Product Film')
    expect(html).toContain('rounded-full')
    expect(html).toContain('justify-center')
  })

  it('renders PillExternalLink and PillButton with trailing icon wells and URL sanitization', () => {
    const safeHtml = renderToStaticMarkup(
      createElement(PillExternalLink, {
        href: 'https://github.com/ALIFKA-HUB/klipstash/releases/latest',
        label: 'Download for Windows',
        variant: 'primary',
        icon: createElement('span', { 'data-icon': 'dl' })
      })
    )
    expect(safeHtml).toContain('btn-pill-primary')
    expect(safeHtml).toContain('btn-pill-icon-well')
    expect(safeHtml).toContain('https://github.com/ALIFKA-HUB/klipstash/releases/latest')

    const blockedHtml = renderToStaticMarkup(
      createElement(PillExternalLink, {
        href: 'javascript:alert(1)',
        label: 'Unsafe',
        variant: 'secondary',
        icon: createElement('span', null)
      })
    )
    expect(blockedHtml).not.toContain('javascript:')
    expect(blockedHtml).toContain('href="#"')

    const buttonHtml = renderToStaticMarkup(
      createElement(PillButton, {
        label: 'Save to Inbox',
        variant: 'primary',
        icon: createElement('span', { 'data-icon': 'plus' })
      })
    )
    expect(buttonHtml).toContain('<button')
    expect(buttonHtml).toContain('btn-pill-primary')
    expect(buttonHtml).toContain('btn-pill-icon-well')
  })

  it('renders AtmosphericBackdrop with aria-hidden spotlight, architectural rails, and fixed film grain', () => {
    const html = renderToStaticMarkup(createElement(AtmosphericBackdrop))

    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('atmo-grid-pattern')
    expect(html).toContain('max-w-7xl')
    expect(html).toContain('film-grain-overlay')
    expect(html).toContain('var(--atmo-spotlight-hero)')
  })

  it('renders RevealOnScroll safely during SSR without IntersectionObserver', () => {
    const html = renderToStaticMarkup(
      createElement(RevealOnScroll, {
        delayMs: 120,
        children: createElement('h2', null, 'Scroll Reveal Content')
      })
    )

    expect(html).toContain('reveal-on-scroll')
    expect(html).toContain('Scroll Reveal Content')
  })

  it('renders sticky Navbar with preserved theme labels and mobile menu controls', () => {
    const darkHtml = renderToStaticMarkup(
      createElement(Navbar, { theme: 'dark', onToggleTheme: () => {} })
    )
    expect(darkHtml).toContain('site-header')
    expect(darkHtml).toContain('href="#scenarios"')
    expect(darkHtml).toContain('aria-label="Switch to paper light theme"')
    expect(darkHtml).toContain('aria-controls="mobile-nav-overlay"')
    expect(darkHtml).toContain('aria-expanded="false"')

    const lightHtml = renderToStaticMarkup(
      createElement(Navbar, { theme: 'light', onToggleTheme: () => {} })
    )
    expect(lightHtml).toContain('aria-label="Switch to obsidian dark theme"')
  })

  it('puts the empty capture field before the inbox without download links', () => {
    const html = renderToStaticMarkup(createElement(HeroSection, { children: createElement(QuickCapturePlayground) }))
    expect(html).toContain('One shortcut to capture it all.')
    expect(html).toContain('Paste a link, quote, or note...')
    expect(html).not.toContain('Download for Windows')
    expect(html.indexOf('<textarea')).toBeLessThan(html.indexOf('Vault views'))
  })

  it('renders three compact inbox rows without an open drawer', () => {
    const html = renderToStaticMarkup(createElement(QuickCapturePlayground))
    expect(html.match(/class="inbox-row"/g)).toHaveLength(3)
    expect(html).not.toContain('Note detail preview')
  })

  it('highlights only the saved ID even with a pinned row above it', () => {
    const notes = createInitialDemoNotes()
    const html = renderToStaticMarkup(createElement(InboxList, {
      notes, highlightedNoteId: notes[1].id, onSelect: () => {}
    }))
    expect(html.match(/data-highlighted="true"/g)).toHaveLength(1)
    expect(html.indexOf('data-highlighted="true"')).toBeGreaterThan(html.indexOf('vercel/ai'))
  })

  it('presents four feature tabs with Smart Links active', () => {
    const html = renderToStaticMarkup(createElement(ScenarioShowcase))
    expect(html.match(/role="tab"/g)).toHaveLength(4)
    expect(html).toContain('aria-labelledby="tab-smart-links"')
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1)
    expect(html).not.toContain('data-double-bezel')
  })

  it('keeps the film in a single frame', () => {
    const html = renderToStaticMarkup(createElement(RemotionShowcaseSection, { theme: 'dark' }))
    expect(html).toContain('See the whole workflow.')
    expect(html).not.toContain('data-double-bezel')
  })

  it('keeps backup details and the final download link without card wrappers', () => {
    const html = renderToStaticMarkup(createElement(PrivacyBackupSection)) + renderToStaticMarkup(createElement(DownloadFooter))
    expect(html).toContain('vault.db')
    expect(html).toContain('Ready to stash?')
    expect(html).toContain('Download for Windows')
    expect(html).not.toContain('data-double-bezel')
  })
})
