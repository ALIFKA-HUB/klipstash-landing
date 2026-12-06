# KlipStash Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the local-first KlipStash Windows landing page with a live in-browser Spotlight Quick Capture and Masonry Vault playground, four real-world scenario showcases, local-first privacy/backup architecture, and Windows Portable `.exe` download links.

**Architecture:** Static Vite + React 19 + TypeScript + Tailwind CSS v4 single-page application sharing the exact KlipStash Studio Reading Dark (default) and Paper Sand Light CSS custom-property tokens, bundled variable fonts, and client-side URL/tag/dedup parsers. The codebase splits cleanly into two non-overlapping parallel builder tracks: Builder A (`landing-playground`) builds the shared brand/card primitives and the interactive Hero Playground, while Builder B (`landing-sections`) builds the page chrome, sections, and root wiring against frozen TypeScript interfaces.

**Tech Stack:** Vite 8, React 19, TypeScript 5.9, Tailwind CSS v4 (`@tailwindcss/vite`), `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`, `lucide-react`, Vitest 5, ESLint 9 (`eslint-plugin-security`, `typescript-eslint`).

---

## Design Read & Aesthetic Dials

**Design Read:** Reading this as: developer and visual-researcher desktop-tool landing page for technical Windows users, with a Precision Craft obsidian-charcoal and warm-amber language, leaning toward Tailwind CSS v4 + Plus Jakarta Sans & JetBrains Mono + restrained purposeful CSS transitions.

**Dials:**
- `DESIGN_VARIANCE: 6` (asymmetric hero and 7/5 + 5/7 bento proportions; distinct layout family per section; strict single-column collapse below `md`)
- `MOTION_INTENSITY: 4` (fluid CSS `cubic-bezier(0.16, 1, 0.3, 1)` transitions for interactive capture focus, card triage, and slide-over drawer; zero scroll-jacking, zero `window.addEventListener('scroll')`, full `prefers-reduced-motion` support)
- `VISUAL_DENSITY: 4` (Studio Reading breathing room `py-16 md:py-24` between sections, paired with authentic high-signal metadata inside the live Playground Vault)

---

## Global Constraints

Every task and component MUST satisfy all constraints below without exception:

1. **Exact Brand & Eye-Comfort Palette ("Studio Reading"):**
   - Dark mode (default on first visit, `data-theme="dark"`): Canvas `#141416`, Surface `#1C1C20`, Elevated/Subtle `#242429`, Border `#2E2E35`, Strong Border `#3F3F49`, Text `#E8E6E1`, Secondary `#9F9DA6`, Muted `#72707A`, Accent `#E09132`, Primary CTA `#E09132` with `#141416` text (7.20:1 contrast).
   - Light mode (Paper Sand toggle, `data-theme="light"`): Canvas `#F4F2EC`, Surface `#FBFBF9`, Subtle `#EAE7DF`, Elevated `#FFFFFF`, Border `#DFDCD2`, Strong Border `#CBC6B8`, Text `#232220`, Secondary `#65635D`, Muted `#8A867E`, Accent `#B86B11`, Primary CTA `#9A570B` with `#FBFBF9` text (5.45:1 contrast).
   - **Page Theme Lock:** The entire page uses ONE active theme at a time. No section flips to an inverted color scheme mid-scroll.
   - **Color Consistency Lock:** Warm Amber (`var(--accent)` / `var(--accent-text)`) is the single brand accent across all sections.
2. **Typography & Offline Fonts:**
   - Bundled offline via `@fontsource-variable/plus-jakarta-sans` (UI & headings) and `@fontsource-variable/jetbrains-mono` (shortcuts `<kbd>`, stars, domains, file paths, timestamps). Never link external Google Fonts.
   - No serif font injection inside sans headlines. Keep `leading-[1.08]` and `pb-1` on display headlines containing descenders (`y g j p q`).
3. **Zero Em-Dashes or En-Dashes (Non-Negotiable):**
   - ZERO `—` (U+2014) and ZERO `–` (U+2013) anywhere visible to the user (headlines, subtext, labels, buttons, tooltips, demo notes, alt text, footer). Use regular hyphens `-`, periods, commas, colons, or Lucide arrow icons instead.
4. **Concise English Copy & Anti-Slop Rules:**
   - Core brand headline verbatim from brandkit: `Catch fast. Find anytime.`
   - NO generic SaaS fluff ("Elevate", "Seamless", "Unleash", "Revolutionize", "Next-Gen").
   - NO fake testimonials, NO fabricated metrics or star claims for KlipStash itself, NO fake "Trusted by" logo wall, NO version badges (`v1.0`, `BETA`) in the hero or footer, NO scroll cues (`Scroll to explore`), NO decorative colored status dots, NO locale/weather strips.
   - **Eyebrow Restraint:** At most 1 uppercase tracking eyebrow across the entire 4-section page (0 is preferred; let strong headlines introduce each section).
   - **Split-Header Ban:** Stack section headline and short subtext vertically (`max-w-[65ch]`). Never place a floating paragraph in the top-right corner beside a headline.
   - **Single CTA Label per Intent:** Every download CTA across Navbar, Hero, and DownloadFooter MUST use the exact label `Download for Windows` (`whitespace-nowrap`, single line on desktop) linking to `EXTERNAL_URLS.releases` (`https://github.com/ALIFKA-HUB/klipstash/releases/latest`). Secondary GitHub links use `View on GitHub` linking to `EXTERNAL_URLS.repo` (`https://github.com/ALIFKA-HUB/klipstash`).
5. **Shape, Material & Icon Discipline:**
   - Unified corner radius scale: `rounded-md` (6px) for compact badges/keycaps, `rounded-lg` (8px) for buttons/inputs, `rounded-xl` (12px) for inner note/smart-link cards, `rounded-2xl` (16px) for main frames (Spotlight Quick Capture window, Vault stage, Bento tiles).
   - Hybrid Precision Craft materiality: `.spotlight-glass` frosted-glass approximation ONLY on the Spotlight Quick Capture popup (plus subtle `.nav-surface` on sticky Navbar), solid matte `.surface-card` everywhere else.
   - Icons exclusively from `lucide-react` with standardized `strokeWidth={1.75}`. Never hand-roll UI icon SVGs (only `BrandMark.tsx` uses the official Clipped Card / Subtle K mark geometry).
6. **React & Security Discipline:**
   - Follow Vercel React Best Practices: `memo` for pure leaf components, hoisted static style/config objects, functional `setState`, lazy `useState` init, ternary conditional rendering (`cond ? <A /> : null`), no inline component definitions inside render.
   - External URLs always guarded through `getSafeExternalUrl()`, image `src` guarded through `getSafeImageSrc()`, external links use `target="_blank" rel="noopener noreferrer"`.
   - Full keyboard focus (`:focus-visible`), accessible `<label>` elements above or paired via `htmlFor` on every input/textarea (never placeholder-only labels), and `aria-live="polite"` feedback for interactive playground actions.

---

## File Ownership & Parallel Execution Split

| Owner | Files Owned (Exclusive Write Ownership) |
|---|---|
| `landing-planner` (Done) | `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `eslint.config.mjs`, `index.html`, `public/favicon.svg`, `src/vite-env.d.ts`, `src/styles/tokens.css`, `src/styles/global.css`, `src/types.ts`, `src/hooks/useTheme.ts`, `src/utils/parsers.ts`, `src/data/demoNotes.ts`, `tests/parsers.test.ts`, `docs/superpowers/plans/2026-12-06-klipstash-landing-plan.md` |
| Builder A (`landing-playground`) | `src/components/BrandMark.tsx`, `src/components/SourceBadge.tsx`, `src/components/SmartLinkCard.tsx`, `src/components/QuickCapturePlayground.tsx` |
| Builder B (`landing-sections`) | `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/ScenarioShowcase.tsx`, `src/components/PrivacyBackupSection.tsx`, `src/components/DownloadFooter.tsx`, `src/App.tsx`, `src/main.tsx` |

Zero files overlap between Builder A and Builder B. Both builders code against the frozen interfaces below.

---

### Task 1: Project Scaffold, Studio Reading Tokens, Demo Data & Client-Side Parsers (Completed by `landing-planner`)

**Files:**
- Created: `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `eslint.config.mjs`, `index.html`, `public/favicon.svg`, `src/vite-env.d.ts`
- Created: `src/styles/tokens.css`, `src/styles/global.css`
- Created: `src/types.ts`, `src/hooks/useTheme.ts`, `src/utils/parsers.ts`, `src/data/demoNotes.ts`
- Test: `tests/parsers.test.ts`

**Interfaces Produced:**
- `src/types.ts`: `LinkSource`, `LinkFetchStatus`, `AttachmentKind`, `NoteStatus`, `VaultView`, `Theme`, `LinkSmartMeta`, `NoteLink`, `NoteAttachment`, `DemoNote`, `DuplicateLinkMatch`, `KnownLinkEnrichment`, `CapturePreset`, `PlaygroundFilter`, `VaultCounts`, `EXTERNAL_URLS`, `Z_INDEX`.
- `src/hooks/useTheme.ts`: `useTheme(): { theme: Theme; setTheme: (next: Theme) => void; toggleTheme: () => void }`.
- `src/utils/parsers.ts`: `classifySource`, `normalizeUrlForDedup`, `inferInitialSmartMeta`, `extractUrls`, `normalizeTag`, `extractInlineTags`, `mergeTags`, `getSafeExternalUrl`, `getSafeImageSrc`, `formatRelativeTime`, `formatBytes`, `findDuplicateLinkMatches`, `buildSmartLinksFromText`, `createPlaygroundNote`, `computeVaultCounts`, `filterNotes`.
- `src/data/demoNotes.ts`: `DEMO_CONTRAST_SHEET_URI`, `DEMO_LAYOUT_WIREFRAME_URI`, `DEMO_YOUTUBE_THUMB_URI`, `DEMO_SCREENSHOT_ATTACHMENT`, `KNOWN_LINK_ENRICHMENTS`, `createInitialDemoNotes`, `CAPTURE_PRESETS`, `SCENARIO_SHOWCASE_LINKS`.

- [x] **Step 1:** Create project configs, `index.html` with no-flicker theme init script, and `/public/favicon.svg`.
- [x] **Step 2:** Create Studio Reading dark/light CSS tokens (`src/styles/tokens.css`) and global utilities (`.spotlight-glass`, `.surface-card`, `.btn-primary`, `.btn-secondary`, `.smart-link-card`, `.playground-masonry`, `:focus-visible`, `prefers-reduced-motion`).
- [x] **Step 3:** Implement shared types, `useTheme`, client-side URL/source/tag/duplicate/filter parsers, local SVG data-URI demo seed data, and Vitest unit tests.
- [x] **Step 4:** Verify `npm install`, `npm test`, `npx tsc --noEmit`, `npx eslint src tests`, and `npm audit --omit=dev --audit-level=high`.

---

### Task 2: Brand & Smart Card Primitives (Builder A - `landing-playground`)

**Files:**
- Create: `src/components/BrandMark.tsx`
- Create: `src/components/SourceBadge.tsx`
- Create: `src/components/SmartLinkCard.tsx`

**Interfaces:**
- Consumes: `LinkSource`, `NoteLink` from `../types`; `getSafeExternalUrl`, `getSafeImageSrc` from `../utils/parsers`.
- Produces (consumed by `QuickCapturePlayground.tsx`, `Navbar.tsx`, `ScenarioShowcase.tsx`, `DownloadFooter.tsx`):
  - `export const BrandMark: NamedExoticComponent<{ size?: number; className?: string }>`
  - `export const SourceBadge: NamedExoticComponent<{ source: LinkSource; compact?: boolean }>`
  - `export const SmartLinkCard: NamedExoticComponent<{ link: NoteLink; compact?: boolean; interactive?: boolean }>`

- [ ] **Step 1: Create `src/components/BrandMark.tsx`**

Exact Clipped Card / Subtle K mark geometry matching KlipStash's desktop app `BrandMark.tsx` and `klipstash-logo-mark.jpg`:

```tsx
import { memo, type ReactElement } from 'react'

export interface BrandMarkProps {
  size?: number
  className?: string
}

/** Clipped Card / Subtle K mark matching the KlipStash brand identity. */
export const BrandMark = memo(function BrandMark({
  size = 26,
  className
}: BrandMarkProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill="#141416"
        stroke="#2E2E35"
        strokeWidth="2"
      />
      <rect x="16" y="18" width="9" height="28" rx="1.2" fill="#E8E6E1" />
      <path d="M29 28L39 18H48L34 32L48 46H39L29 36V28Z" fill="#E09132" />
    </svg>
  )
})
```

- [ ] **Step 2: Create `src/components/SourceBadge.tsx`**

Platform source badge matching desktop `SourceBadge.tsx` with hoisted style map (`rendering-hoist-jsx` / `rerender-memo`):

```tsx
import { memo, type CSSProperties, type ReactElement } from 'react'
import type { LinkSource } from '../types'

const SOURCE_STYLE: Record<LinkSource, CSSProperties> = {
  GitHub: { backgroundColor: 'rgba(148, 163, 184, 0.14)', color: 'var(--text-primary)' },
  Threads: { backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' },
  X: { backgroundColor: 'rgba(148, 163, 184, 0.14)', color: 'var(--text-primary)' },
  YouTube: { backgroundColor: 'rgba(220, 38, 38, 0.13)', color: '#d45050' },
  Reddit: { backgroundColor: 'rgba(234, 88, 12, 0.13)', color: '#d96b27' },
  'Hacker News': { backgroundColor: 'rgba(224, 145, 50, 0.15)', color: 'var(--accent-text)' },
  Web: { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }
}

export interface SourceBadgeProps {
  source: LinkSource
  compact?: boolean
}

/** Compact platform source badge for detected links. */
export const SourceBadge = memo(function SourceBadge({
  source,
  compact = false
}: SourceBadgeProps): ReactElement {
  return (
    <span
      className={
        compact
          ? 'inline-flex items-center rounded-md px-[7px] py-[2px] text-[11px] font-medium'
          : 'inline-flex items-center rounded-md px-[9px] py-[3px] text-xs font-medium'
      }
      style={SOURCE_STYLE[source]}
    >
      {source}
    </span>
  )
})
```

- [ ] **Step 3: Create `src/components/SmartLinkCard.tsx`**

Renders GitHub Repo, Threads/X login-wall resilient Social, YouTube video, and generic Web Smart Cards.
- Uses `getSafeExternalUrl(link.url)` and `getSafeImageSrc(link.imageUrl)` from `../utils/parsers`.
- Uses semantic `<a>` with `target="_blank" rel="noopener noreferrer"` and `onClick={(e) => e.stopPropagation()}` when `interactive && safeUrl`, or a non-interactive `<div>` wrapper when `interactive === false || !safeUrl`.
- Uses `lucide-react` icons (`ExternalLink`, `GitBranch`, `Play`, `Star`) with `strokeWidth={1.75}`.
- Note on language indicator: use a crisp `font-mono-meta` label (avoid decorative colored dots so the zero-decorative-dot check stays spotless, or keep language text clean inside `span`).
- Handles image load error gracefully via `failedImgUrl` state.

```tsx
import { memo, useCallback, useState, type CSSProperties, type MouseEvent, type ReactElement, type ReactNode } from 'react'
import { ExternalLink, GitBranch, Play, Star } from 'lucide-react'
import type { NoteLink } from '../types'
import { getSafeExternalUrl, getSafeImageSrc } from '../utils/parsers'

const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }
const STAR_PILL_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}
const FALLBACK_BADGE_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)',
  color: 'var(--text-secondary)'
}

function formatStars(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
  return String(count)
}

export interface SmartLinkCardProps {
  link: NoteLink
  compact?: boolean
  interactive?: boolean
}

function stopCardPropagation(e: MouseEvent<HTMLAnchorElement>): void {
  e.stopPropagation()
}

/** Platform-aware smart link preview card for GitHub, social, YouTube, and web links. */
export const SmartLinkCard = memo(function SmartLinkCard({
  link,
  compact = false,
  interactive = true
}: SmartLinkCardProps): ReactElement {
  const [failedImgUrl, setFailedImgUrl] = useState<string | null>(null)
  const safeUrl = getSafeExternalUrl(link.url)
  const safeImageUrl = getSafeImageSrc(link.imageUrl)
  const showImage = Boolean(safeImageUrl && failedImgUrl !== safeImageUrl)

  const handleImageError = useCallback((): void => {
    if (safeImageUrl) {
      setFailedImgUrl(safeImageUrl)
    }
  }, [safeImageUrl])

  const wrap = (className: string, content: ReactNode): ReactElement => {
    if (interactive && safeUrl) {
      return (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopCardPropagation}
          className={className}
        >
          {content}
        </a>
      )
    }
    return <div className={className}>{content}</div>
  }

  if (link.meta.kind === 'github') {
    const githubMeta = link.meta
    return wrap(
      `smart-link-card block w-full rounded-xl border text-left ${compact ? 'p-2.5' : 'p-3'}`,
      <>
        <div className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
            <GitBranch size={13} strokeWidth={1.75} className="shrink-0" style={ACCENT_TEXT_STYLE} />
            <span className="font-mono-meta truncate">{githubMeta.ownerRepo}</span>
          </span>
          {githubMeta.stars !== null ? (
            <span
              className="font-mono-meta inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px]"
              style={STAR_PILL_STYLE}
            >
              <Star size={10} strokeWidth={1.75} />
              {formatStars(githubMeta.stars)}
            </span>
          ) : null}
        </div>
        {link.description ? (
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug" style={TEXT_SECONDARY_STYLE}>
            {link.description}
          </p>
        ) : null}
        <div className="mt-2 flex items-center justify-between text-[11px]" style={TEXT_MUTED_STYLE}>
          <span className="font-mono-meta">
            {githubMeta.language ?? 'github.com'}
          </span>
          <ExternalLink size={12} strokeWidth={1.75} />
        </div>
      </>
    )
  }

  if (link.meta.kind === 'social') {
    const socialMeta = link.meta
    return wrap(
      `smart-link-card block w-full rounded-xl border text-left ${compact ? 'p-2.5' : 'p-3'}`,
      <>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-meta truncate text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
            {socialMeta.handle ?? link.domain}
          </span>
          <span className="text-[11px] font-medium" style={ACCENT_TEXT_STYLE}>
            {link.source}
          </span>
        </div>
        {link.title ? (
          <div className="mt-1 line-clamp-2 text-[12px]" style={TEXT_SECONDARY_STYLE}>
            {link.title}
          </div>
        ) : link.fetchStatus === 'failed' ? (
          <div
            className="mt-1.5 inline-flex rounded-md px-2 py-0.5 text-[11px]"
            style={FALLBACK_BADGE_STYLE}
          >
            Login-wall resilient local card
          </div>
        ) : null}
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]" style={TEXT_MUTED_STYLE}>
          <span className="font-mono-meta truncate">{link.domain}</span>
          <ExternalLink size={12} strokeWidth={1.75} className="shrink-0" />
        </div>
      </>
    )
  }

  if (link.meta.kind === 'youtube') {
    const ytMeta = link.meta
    return wrap(
      `smart-link-card flex w-full items-center gap-2.5 overflow-hidden rounded-xl border text-left ${compact ? 'p-1.5' : 'p-2'}`,
      <>
        <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-black/30">
          {showImage && safeImageUrl ? (
            <img
              src={safeImageUrl}
              alt={link.title ?? 'YouTube video preview'}
              loading="lazy"
              onError={handleImageError}
              className="h-full w-full object-cover"
            />
          ) : null}
          <span
            className="absolute inset-0 flex items-center justify-center bg-black/30 text-white"
            aria-hidden="true"
          >
            <Play size={14} strokeWidth={1.75} />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="line-clamp-2 text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
            {link.title ?? 'YouTube Video'}
          </div>
          <div className="mt-0.5 truncate text-[11px]" style={TEXT_MUTED_STYLE}>
            {ytMeta.channel ?? link.domain}
          </div>
        </div>
      </>
    )
  }

  return wrap(
    `smart-link-card flex w-full items-start justify-between gap-2.5 rounded-xl border text-left ${compact ? 'p-2' : 'p-2.5'}`,
    <>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
          {link.title ?? link.domain}
        </div>
        {link.description ? (
          <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug" style={TEXT_SECONDARY_STYLE}>
            {link.description}
          </p>
        ) : (
          <p className="font-mono-meta mt-0.5 truncate text-[11px]" style={TEXT_MUTED_STYLE}>
            {link.url}
          </p>
        )}
      </div>
      {showImage && safeImageUrl ? (
        <img
          src={safeImageUrl}
          alt={link.title ?? link.domain}
          loading="lazy"
          onError={handleImageError}
          className="h-12 w-16 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <ExternalLink size={13} strokeWidth={1.75} className="mt-0.5 shrink-0" style={TEXT_MUTED_STYLE} />
      )}
    </>
  )
})
```

- [ ] **Step 4: Run typecheck and lint on Task 2 files**

Run: `npx tsc --noEmit && npx eslint src/components/BrandMark.tsx src/components/SourceBadge.tsx src/components/SmartLinkCard.tsx`
Expected: PASS with 0 errors and 0 warnings.

---

### Task 3: Interactive Hero Quick Capture & Mini Masonry Vault Playground (Builder A - `landing-playground`)

**Files:**
- Create: `src/components/QuickCapturePlayground.tsx`

**Interfaces:**
- Consumes:
  - `DemoNote`, `NoteAttachment`, `VaultView`, `Z_INDEX` from `../types`
  - `CAPTURE_PRESETS`, `KNOWN_LINK_ENRICHMENTS`, `createInitialDemoNotes` from `../data/demoNotes`
  - `computeVaultCounts`, `createPlaygroundNote`, `extractInlineTags`, `extractUrls`, `filterNotes`, `findDuplicateLinkMatches`, `formatBytes`, `formatRelativeTime`, `getSafeImageSrc` from `../utils/parsers`
  - `BrandMark` from `./BrandMark`
  - `SourceBadge` from `./SourceBadge`
  - `SmartLinkCard` from `./SmartLinkCard`
- Produces (consumed by `src/App.tsx`):
  - `export interface QuickCapturePlaygroundProps { className?: string }`
  - `export function QuickCapturePlayground({ className }: QuickCapturePlaygroundProps): ReactElement`

**Exact Functional Requirements for `QuickCapturePlayground.tsx`:**
1. **Spotlight Quick Capture Box (`.spotlight-glass`, `rounded-2xl`)**:
   - Top bar with `BrandMark` (size 20), title `"Quick Capture"`, subtle `"In-browser simulation"` text (no fake version stamp!), `Pin` toggle button (visual active highlight), and `<kbd className="kbd-cap">Ctrl+Shift+Space</kbd>` shortcut hint (and pressing `Ctrl+Shift+Space` or clicking the bar focuses the textarea!).
   - Preset chips row (`CAPTURE_PRESETS`): 1-click buttons for `GitHub Repo`, `Duplicate URL`, `Threads Quote`, `YouTube Talk`, `Screenshot Clip`. Clicking a preset populates `draft` (and `stagedAttachment` if the preset has one) and focuses the textarea immediately so the user sees live source detection, tags, or the Duplicate Guard banner before saving!
   - Accessible `<label htmlFor="playground-capture-input">` above the textarea (never placeholder-only). Textarea supports `Ctrl+Enter` / `Cmd+Enter` to save immediately.
   - **Live Duplicate Link Guard Banner**: Computed via `useMemo(() => findDuplicateLinkMatches(draft, notes), [draft, notes])`. When `duplicates.length > 0`, displays a warm-amber tinted inline alert:
     - Shows `Already saved ${dup.relativeAge}` + normalized domain/snippet
     - **[Open Existing]** button switches view to `'all'` if needed, opens that note in the Slide-Over Detail Drawer, and highlights it!
     - Visitor can still click **Save Anyway** (primary button) to add a fresh note.
   - **Live Detection Strip**: Shows detected `SourceBadge` pills (`extractUrls(draft)`), detected `#tags` (`extractInlineTags(draft)`), and staged screenshot attachment chip with thumbnail + remove (`X`) button when present.
   - Footer bar with inline error message if user clicks Save on empty draft, `<kbd className="kbd-cap">Ctrl+Enter</kbd>`, and **Save to Inbox** (`.btn-primary`, disabled visually only or triggers inline validation).
2. **Live Mini Masonry Vault (solid matte `.surface-card`, `rounded-2xl`)**:
   - Vault Toolbar:
     - View tabs (`Inbox` with live `counts.inbox` badge, `All` with `counts.all`, `Done` with `counts.done`, `Pinned` with `counts.pinned`).
     - Live search input with `<label htmlFor="playground-vault-search" className="sr-only">Search saved notes</label>` and clear (`X`) button when non-empty.
     - Subtle `Reset` button (using `RotateCcw`) when notes were edited/added so visitors can reset the sandbox cleanly.
   - Adaptive Masonry Grid (`.playground-masonry` + `selectedNote ? 'drawer-open' : ''`):
     - Renders `filteredNotes` inside `.playground-masonry-item` cards (`rounded-xl`, `bg-[var(--bg-canvas)]`, `border-[var(--border-subtle)]`).
     - **Smart Clamp on every card**:
       - Max 1 hero image thumbnail (`h-32 w-full object-cover rounded-lg` validated with `getSafeImageSrc`) + `+N files` compact chip when extra attachments exist.
       - Clamped body text (`line-clamp-4` showing clean body text with blockquotes readable).
       - Up to 2 `SmartLinkCard` (`compact`) previews + `+N more links` counter.
       - Compact `#tag` pills and `formatRelativeTime(note.createdAt)` mono timestamp.
       - Action bar (accessible buttons with `aria-label`, stopping card click propagation):
         - **Mark Done / Reopen** (`Check` / `RotateCcw`)
         - **1-Click Copy** (`Copy` / `Check`) copies primary link URL (or note body if no links) via `navigator.clipboard?.writeText(...)` with fallback and shows transient `"Copied link"` / `"Copied note"` toast!
         - **Pin / Unpin** (`Pin`)
     - Clicking a card opens the **Slide-Over Detail Drawer** (`~420px` panel on desktop side-by-side inside the Vault container, or modal sheet on mobile `< lg`, `Escape` key closes it).
   - **Slide-Over Detail Drawer**:
     - Header: status pill (`Inbox` / `Done`), Pin toggle, Mark Done toggle, 1-Click Copy, Delete note (with `"Removed from sandbox"` toast), and Close (`X`) button.
     - Full unclamped note body, all image previews + file chips (`formatBytes`), all `SmartLinkCard` cards (non-compact), all `#tags`, and `formatRelativeTime` metadata.
   - **Empty State**:
     - When `filteredNotes.length === 0`, renders a calm composed empty state explaining why (e.g. `"Inbox is clear"` or `"No notes match this filter"`) with a 1-click action (`Show All Notes` or `Clear Search`).
   - **Transient Feedback Toast** (`role="status" aria-live="polite"`):
     - Auto-clears via `useEffect` timeout cleanup (`clearTimeout`).
3. **Code Structure & Performance**:
   - Extract `PlaygroundNoteCard` and `NoteDetailPanel` as module-level `memo` components inside `QuickCapturePlayground.tsx` (NEVER define sub-components inside the render body of `QuickCapturePlayground` — `rerender-no-inline-components`).
   - Use functional state updates (`setNotes((prev) => ...)`) for stable `useCallback` handlers.
   - ZERO em-dashes (`—`) and ZERO en-dashes (`–`) in all strings!

- [ ] **Step 1: Implement `src/components/QuickCapturePlayground.tsx`**

Use the exact component contract and data flow below (define `PlaygroundNoteCard` and `NoteDetailPanel` as module-level `memo` components before `QuickCapturePlayground`):

```tsx
export interface QuickCapturePlaygroundProps {
  className?: string
}

interface PlaygroundNoteCardProps {
  note: DemoNote
  selected: boolean
  onSelect: (noteId: string) => void
  onToggleDone: (noteId: string) => void
  onTogglePin: (noteId: string) => void
  onCopy: (note: DemoNote) => void
}

interface NoteDetailPanelProps {
  note: DemoNote
  onClose: () => void
  onToggleDone: (noteId: string) => void
  onTogglePin: (noteId: string) => void
  onCopy: (note: DemoNote) => void
  onDelete: (noteId: string) => void
}
```

State and memoized derivations inside `QuickCapturePlayground`:
```tsx
const [notes, setNotes] = useState<DemoNote[]>(() => createInitialDemoNotes())
const [draft, setDraft] = useState<string>('')
const [stagedAttachment, setStagedAttachment] = useState<NoteAttachment | null>(null)
const [capturePinned, setCapturePinned] = useState<boolean>(false)
const [captureError, setCaptureError] = useState<string | null>(null)
const [view, setView] = useState<VaultView>('inbox')
const [query, setQuery] = useState<string>('')
const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
const [toastMessage, setToastMessage] = useState<string | null>(null)
const [isDirty, setIsDirty] = useState<boolean>(false)

const detectedUrls = useMemo(() => extractUrls(draft), [draft])
const detectedTags = useMemo(() => extractInlineTags(draft), [draft])
const duplicateMatches = useMemo(() => findDuplicateLinkMatches(draft, notes), [draft, notes])
const counts = useMemo(() => computeVaultCounts(notes), [notes])
const filteredNotes = useMemo(
  () => filterNotes(notes, { view, query, source: null, tag: null }),
  [notes, view, query]
)
const selectedNote = useMemo(
  () => notes.find((item) => item.id === selectedNoteId) ?? null,
  [notes, selectedNoteId]
)
```

Keyboard & interaction behaviors to wire cleanly:
1. Global `keydown` listener inside `useEffect` (with cleanup) listens for `Ctrl+Shift+Space` (focuses capture textarea and scrolls playground into view smoothly if needed) and `Escape` (closes active Slide-Over Detail Drawer).
2. Textarea `onKeyDown` submits on `(e.ctrlKey || e.metaKey) && e.key === 'Enter'`.
3. `handleSave` validates `draft.trim().length > 0 || stagedAttachment !== null`; if empty, sets `captureError` inline (`"Type a note, paste a URL, or pick a preset below."`). Otherwise calls `createPlaygroundNote({ body: draft, attachments: stagedAttachment ? [stagedAttachment] : [], knownEnrichments: KNOWN_LINK_ENRICHMENTS })`, prepends to `notes`, clears `draft` and `stagedAttachment`, ensures `view` is `'inbox'` or `'all'`, selects the new note optionally or leaves grid visible, and shows toast `"Saved to Inbox"`.
4. `handleOpenExisting(noteId: string)` sets `view` to `'all'` if the existing note is `'done'`, sets `query` to `''`, sets `selectedNoteId(noteId)`, and shows toast `"Opened existing note"`.
5. `handleCopy(note: DemoNote)` copies `note.links[0]?.url ?? note.body` via `navigator.clipboard?.writeText(...)` (caught safely if unavailable) and sets toast `"Copied primary URL"` or `"Copied note text"`.
6. `handleReset()` restores `createInitialDemoNotes()`, clears filters/draft/selection, and resets `isDirty` to `false`.

- [ ] **Step 2: Run typecheck, lint, and tests**

Run: `npx tsc --noEmit && npx eslint src tests && npm test`
Expected: PASS with 0 errors and 0 warnings.

---

### Task 4: Sticky Single-Row Navbar & Hero Section (Builder B - `landing-sections`)

**Files:**
- Create: `src/components/Navbar.tsx`
- Create: `src/components/HeroSection.tsx`

**Interfaces:**
- Consumes:
  - `EXTERNAL_URLS`, `Theme`, `Z_INDEX` from `../types`
  - `BrandMark` from `./BrandMark`
- Produces:
  - `export interface NavbarProps { theme: Theme; onToggleTheme: () => void }`
  - `export function Navbar({ theme, onToggleTheme }: NavbarProps): ReactElement`
  - `export interface HeroSectionProps { children: ReactNode }`
  - `export function HeroSection({ children }: HeroSectionProps): ReactElement`

- [ ] **Step 1: Create `src/components/Navbar.tsx`**

Hard design rules:
- Height `h-16` (`64px`, strictly <= 80px), sticky `top-0` with `zIndex: Z_INDEX.stickyNav` and `.nav-surface`.
- Single line on desktop: left `BrandMark` (size 28) + `"KlipStash"` wordmark (`font-semibold tracking-tight`), center/right nav links (`Playground`, `Scenarios`, `Local-First` hidden on very small screens or compact row so it NEVER wraps onto 2 lines), Dark/Light theme toggle button (`Sun` / `Moon` from `lucide-react`, `strokeWidth={1.75}`, clear `aria-label` e.g. `"Switch to paper light theme"` / `"Switch to obsidian dark theme"`), and single primary CTA (`Download for Windows`, `.btn-primary`, `whitespace-nowrap`, linking to `EXTERNAL_URLS.releases`).
- On `< sm` mobile screens, keep Brand + Theme toggle + compact Download button on one clean line (hide anchor links below `md:flex`).

```tsx
import { type ReactElement } from 'react'
import { Download, Moon, Sun } from 'lucide-react'
import { EXTERNAL_URLS, Z_INDEX, type Theme } from '../types'
import { BrandMark } from './BrandMark'

export interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { href: '#playground', label: 'Playground' },
  { href: '#scenarios', label: 'Scenarios' },
  { href: '#local-first', label: 'Local-First' }
] as const

export function Navbar({ theme, onToggleTheme }: NavbarProps): ReactElement {
  return (
    <header
      className="nav-surface sticky top-0 w-full"
      style={{ zIndex: Z_INDEX.stickyNav }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          <BrandMark size={28} />
          <span>KlipStash</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium transition-colors hover:opacity-100"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to paper light theme' : 'Switch to obsidian dark theme'}
            title={theme === 'dark' ? 'Paper Light mode' : 'Obsidian Dark mode'}
            className="btn-secondary h-9 w-9 p-0"
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.75} />
            ) : (
              <Moon size={16} strokeWidth={1.75} />
            )}
          </button>

          <a
            href={EXTERNAL_URLS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary h-9 px-3.5 text-sm"
          >
            <Download size={15} strokeWidth={1.75} />
            <span>Download for Windows</span>
          </a>
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 2: Create `src/components/HeroSection.tsx`**

Hard design rules:
- Top padding `pt-10 pb-14 md:pt-14 md:pb-20` (strictly under `pt-24` cap; NEVER `h-screen`).
- Asymmetric top hero header (`grid-cols-1 lg:grid-cols-12 items-end gap-8`):
  - Left (`lg:col-span-7`):
    - NO eyebrow (keeps eyebrow count <= 1 page-wide and matches the clean Brandkit cover!).
    - Headline (`<h1>`, max 2 lines, `text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08] pb-1`):
      `Catch fast.` / `<span style={{ color: 'var(--accent)' }}>Find anytime.</span>`
    - Subtext (16 words, strictly <= 20 words, max 3 lines, zero em-dashes):
      `Local-first Windows quick capture and visual research vault. Save GitHub repos, Threads posts, and screenshots offline.`
  - Right (`lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end`):
    - Primary CTA (`Download for Windows`, `.btn-primary h-11 px-5 text-sm`) + Secondary CTA (`View on GitHub`, `.btn-secondary h-11 px-4 text-sm`).
    - NO micro-tagline below CTAs, NO version pill, NO trust strip, NO scroll cue!
- Directly below the compact hero header (visible in the initial desktop viewport!): `<div id="playground" className="mt-8 md:mt-10 scroll-mt-20">{children}</div>`.

```tsx
import { type ReactElement, type ReactNode } from 'react'
import { Download, Github } from 'lucide-react'
import { EXTERNAL_URLS } from '../types'

export interface HeroSectionProps {
  children: ReactNode
}

export function HeroSection({ children }: HeroSectionProps): ReactElement {
  return (
    <section
      id="top"
      className="mx-auto w-full max-w-7xl px-4 pt-10 pb-16 sm:px-6 md:pt-14 md:pb-20 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <h1
            className="pb-1 text-4xl font-bold tracking-tight leading-[1.08] sm:text-5xl lg:text-[54px]"
            style={{ color: 'var(--text-primary)' }}
          >
            Catch fast.{' '}
            <span style={{ color: 'var(--accent)' }}>Find anytime.</span>
          </h1>
          <p
            className="mt-4 max-w-[54ch] text-base leading-relaxed sm:text-[17px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Local-first Windows quick capture and visual research vault. Save GitHub repos,
            Threads posts, and screenshots offline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
          <a
            href={EXTERNAL_URLS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary h-11 px-5 text-sm"
          >
            <Download size={16} strokeWidth={1.75} />
            <span>Download for Windows</span>
          </a>
          <a
            href={EXTERNAL_URLS.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary h-11 px-4 text-sm"
          >
            <Github size={16} strokeWidth={1.75} />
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
```

---

### Task 5: Real-World Scenario Showcase Bento (Builder B - `landing-sections`)

**Files:**
- Create: `src/components/ScenarioShowcase.tsx`

**Interfaces:**
- Consumes:
  - `SCENARIO_SHOWCASE_LINKS`, `DEMO_CONTRAST_SHEET_URI` from `../data/demoNotes`
  - `SmartLinkCard` from `./SmartLinkCard`
  - `SourceBadge` from `./SourceBadge`
- Produces:
  - `export function ScenarioShowcase(): ReactElement`

**Layout & Aesthetic Requirements:**
- Section header stacked vertically (`max-w-[65ch]`, NO split-header float, NO eyebrow, NO section numbers):
  - `<h2>`: `Built for messy research links`
  - Subtitle (18 words): `Every capture resolves locally first, handles social login walls cleanly, and keeps your visual vault scannable.`
- **Asymmetric 4-Cell Editorial Bento** (`grid-cols-1 lg:grid-cols-12 gap-5`, exact 4 cells for 4 scenarios, zero empty tiles, varied surface tints so cells are visually distinct):
  1. **Cell 1 (`lg:col-span-7`, `.surface-card rounded-2xl p-6`) - GitHub Repo Smart Cards**:
     - Explains instant local save + GitHub REST metadata fallback to Open Graph HTML on rate limits.
     - Embeds real `<SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.github} interactive={false} />` paired with `<SourceBadge source="GitHub" />` and `<kbd className="kbd-cap">api.github.com</kbd>`.
  2. **Cell 2 (`lg:col-span-5`, `.surface-subtle rounded-2xl p-6`) - Threads & X Login-Wall Fallback**:
     - Explains offline `@handle` parsing so social login walls never leave broken empty links.
     - Embeds a short realistic quote snippet + real `<SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.threadsFallback} interactive={false} />`.
  3. **Cell 3 (`lg:col-span-5`, `rounded-2xl border p-6` with subtle amber-tinted left accent border `var(--accent)`) - Duplicate Link Guard**:
     - Explains canonical URL normalization (`www.`, `utm_*`, trailing slash, hash fragments stripped).
     - Embeds an authentic inline duplicate-guard strip showing `"Already saved 2 days ago"` with a clean `"Open Existing"` preview chip (matching the desktop Quick Capture alert).
  4. **Cell 4 (`lg:col-span-7`, `.surface-card rounded-2xl p-6`) - Inbox Triage & Smart Clamp**:
     - Explains `Inbox` -> `Done` workflow, 1-click Copy, Smart Clamp (`1 hero image`, clamped lines, file chips), and Slide-Over Side Drawer (`~480px`) keeping the grid visible.
     - Embeds the locally generated `DEMO_CONTRAST_SHEET_URI` preview image (`rounded-xl border`, clean `alt` text, ZERO pills overlaid on top of the image!) alongside compact triage state indicators (`Inbox`, `Done`, `Pin`, `Copy`).
- ZERO em-dashes (`—`) or en-dashes (`–`).

- [ ] **Step 1: Implement `src/components/ScenarioShowcase.tsx`**

```tsx
import { type ReactElement } from 'react'
import { AlertTriangle, ArrowUpRight, Check, Copy, Pin } from 'lucide-react'
import { DEMO_CONTRAST_SHEET_URI, SCENARIO_SHOWCASE_LINKS } from '../data/demoNotes'
import { SmartLinkCard } from './SmartLinkCard'
import { SourceBadge } from './SourceBadge'

export function ScenarioShowcase(): ReactElement {
  return (
    <section
      id="scenarios"
      aria-labelledby="scenarios-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="max-w-[62ch]">
        <h2
          id="scenarios-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Built for messy research links
        </h2>
        <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Every capture resolves locally first, handles social login walls cleanly, and keeps your
          visual vault scannable.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <article className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <SourceBadge source="GitHub" />
              <span className="kbd-cap">api.github.com</span>
            </div>
            <h3
              className="mt-4 text-xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              GitHub Repository Smart Cards
            </h3>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Paste any repository URL for an instant local card. Background enrichment pulls
              description, star count, and primary language, falling back to Open Graph HTML on rate
              limits.
            </p>
          </div>
          <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.github} interactive={false} />
        </article>

        <article className="surface-subtle flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <SourceBadge source="Threads" />
              <SourceBadge source="X" />
            </div>
            <h3
              className="mt-4 text-xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Threads and X Login-Wall Fallback
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Extracts the author handle and platform offline. When a social site blocks scraping,
              your pasted quote pairs cleanly with a working social link card.
            </p>
          </div>
          <div className="space-y-2.5">
            <blockquote
              className="rounded-xl border-l-2 px-3.5 py-2.5 text-xs leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--accent)',
                color: 'var(--text-secondary)'
              }}
            >
              &ldquo;Dark UI fails when cards jump straight from pure black to pure white. Step
              luminance gently and keep borders quiet.&rdquo;
            </blockquote>
            <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.threadsFallback} interactive={false} />
          </div>
        </article>

        <article
          className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-5"
          style={{ borderLeftWidth: '3px', borderLeftColor: 'var(--accent)' }}
        >
          <div>
            <span className="kbd-cap">Canonical URL Check</span>
            <h3
              className="mt-4 text-xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Duplicate Link Guard
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Strips tracking queries, trailing slashes, and www prefixes while you type. Jump
              straight to the original note in the detail drawer or save a fresh entry anyway.
            </p>
          </div>

          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent)'
            }}
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                size={16}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--accent-text)' }}
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Already saved 2 days ago
                </p>
                <p className="font-mono-meta mt-0.5 truncate text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  github.com/vercel/ai
                </p>
              </div>
              <span
                className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)'
                }}
              >
                Open Existing
                <ArrowUpRight size={11} strokeWidth={1.75} />
              </span>
            </div>
          </div>
        </article>

        <article className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="kbd-cap">Inbox to Done</span>
              <span className="kbd-cap">480px Drawer</span>
            </div>
            <h3
              className="mt-4 text-xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Fast Inbox Triage and Smart Clamp
            </h3>
            <p className="mt-2 max-w-[58ch] text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Long clips clamp to one hero image, compact body lines, and file chips so the masonry
              grid stays calm. Click any card to inspect everything in the slide-over drawer while
              marking items Done or copying URLs in one click.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
            <img
              src={DEMO_CONTRAST_SHEET_URI}
              alt="Studio Reading contrast and color token audit sheet stored as a local KlipStash image attachment"
              loading="lazy"
              className="w-full rounded-xl border sm:col-span-7"
              style={{ borderColor: 'var(--border-subtle)' }}
            />
            <div className="flex flex-col gap-2 sm:col-span-5">
              <div className="surface-subtle flex items-center justify-between rounded-lg px-3 py-2 text-xs">
                <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  <Check size={14} strokeWidth={1.75} style={{ color: 'var(--accent-text)' }} />
                  Mark Done
                </span>
                <span className="font-mono-meta text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Inbox -&gt; Done
                </span>
              </div>
              <div className="surface-subtle flex items-center justify-between rounded-lg px-3 py-2 text-xs">
                <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  <Copy size={14} strokeWidth={1.75} style={{ color: 'var(--text-secondary)' }} />
                  1-Click Copy
                </span>
                <span className="font-mono-meta text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  URL or body
                </span>
              </div>
              <div className="surface-subtle flex items-center justify-between rounded-lg px-3 py-2 text-xs">
                <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  <Pin size={14} strokeWidth={1.75} style={{ color: 'var(--text-secondary)' }} />
                  Pin to Top
                </span>
                <span className="font-mono-meta text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Always first
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
```

---

### Task 6: Local-First Privacy & Backup Section (Builder B - `landing-sections`)

**Files:**
- Create: `src/components/PrivacyBackupSection.tsx`

**Interfaces:**
- Consumes: `lucide-react` icons (`Database`, `FolderArchive`, `Monitor`, `ShieldCheck`, `HardDrive`, `FileCode2`)
- Produces:
  - `export function PrivacyBackupSection(): ReactElement`

**Layout & Aesthetic Requirements:**
- Distinct layout family from Hero & Bento: **Split Architectural Ledger** (`grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start`), enclosed by a calm top border `border-t` (`var(--border-subtle)`) inside the same active theme (NO theme inversion!).
- Left column (`lg:col-span-5`):
  - Stacked heading (NO eyebrow): `Your research stays on your disk`
  - Concise body (20 words): `No account walls, no cloud sync fees, and no vendor lock-in. Every note and attachment lives in a plain local folder.`
  - Concrete **Backup Archive Anatomy** card (`.surface-subtle rounded-2xl p-5 font-mono-meta text-xs`): shows the real `.zip` archive structure created by KlipStash's 1-click Export Backup:
    - `klipstash-backup.zip`
    - `vault.db` (SQLite WASM database, atomic `.tmp` swap)
    - `attachments/` (flat `<uuid>.<ext>` local media files)
    - `manifest.json` (schema checksum and archive metadata)
- Right column (`lg:col-span-7`):
  - 2x2 hairline-framed architectural grid (`grid-cols-1 sm:grid-cols-2 gap-4`) covering the 4 concrete guarantees:
    1. **SQLite WASM Local Engine**: Embedded `sql.js` writes atomically through `vault.db.tmp` rename so crashes never corrupt notes.
    2. **Zero Cloud, Zero Telemetry**: Offline bundled fonts, local full-text search, and SSRF-guarded link fetching with a 5s timeout and 512 KB cap.
    3. **Portable `.zip` Backup & Restore**: One-click export and import with Zip-Slip path traversal protection and SQLite header validation.
    4. **Windows Portable `.exe` & System Tray**: Runs from a single x64 portable executable, resides quietly in the system tray, and summons on `Ctrl+Shift+Space`.
- ZERO em-dashes (`—`) or en-dashes (`–`), ZERO fake precision claims, ZERO `border-t + border-b` 10-row spec tables.

- [ ] **Step 1: Implement `src/components/PrivacyBackupSection.tsx`**

```tsx
import { type ReactElement } from 'react'
import { Database, FolderArchive, HardDrive, Monitor, ShieldCheck } from 'lucide-react'

const GUARANTEES = [
  {
    id: 'sqlite',
    title: 'Local SQLite WASM Engine',
    body: 'Notes, tags, links, and drafts persist in an embedded SQLite database written through atomic temporary file swaps.',
    icon: Database
  },
  {
    id: 'offline',
    title: 'Zero Cloud and Zero Accounts',
    body: 'Offline bundled fonts, local search indexing, and an SSRF-guarded link fetcher capped at 5 seconds and 512 KB.',
    icon: ShieldCheck
  },
  {
    id: 'backup',
    title: 'Portable Zip Backup and Restore',
    body: 'Export your entire vault in one click. Imports validate Zip-Slip paths and SQLite headers before touching live data.',
    icon: FolderArchive
  },
  {
    id: 'windows',
    title: 'Windows Portable Executable',
    body: 'Ships as a single x64 portable .exe with system tray residency, Ctrl+Shift+Space capture, and optional startup launch.',
    icon: Monitor
  }
] as const

export function PrivacyBackupSection(): ReactElement {
  return (
    <section
      id="local-first"
      aria-labelledby="local-first-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 border-t px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2
            id="local-first-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Your research stays on your disk
          </h2>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            No accounts, no subscriptions, and no remote storage lock-in. Every note and screenshot
            lives inside a transparent local folder you can back up anytime.
          </p>

          <div className="surface-subtle mt-6 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <HardDrive size={15} strokeWidth={1.75} style={{ color: 'var(--accent-text)' }} />
              <span className="font-mono-meta">klipstash-backup.zip</span>
            </div>
            <div
              className="font-mono-meta mt-3 space-y-2 border-l pl-4 text-xs"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
            >
              <div className="flex items-center justify-between gap-3">
                <span style={{ color: 'var(--text-primary)' }}>vault.db</span>
                <span style={{ color: 'var(--text-muted)' }}>SQLite WASM</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span style={{ color: 'var(--text-primary)' }}>attachments/</span>
                <span style={{ color: 'var(--text-muted)' }}>uuid media files</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span style={{ color: 'var(--text-primary)' }}>manifest.json</span>
                <span style={{ color: 'var(--text-muted)' }}>format metadata</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {GUARANTEES.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.id} className="surface-card rounded-2xl p-5">
                <div
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                >
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <h3
                  className="mt-4 text-base font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
```

---

### Task 7: Final Download CTA, Footer & App Assembly (Builder B - `landing-sections`)

**Files:**
- Create: `src/components/DownloadFooter.tsx`
- Create: `src/App.tsx`
- Create: `src/main.tsx`

**Interfaces:**
- Consumes:
  - `EXTERNAL_URLS` from `../types`
  - `useTheme` from `../hooks/useTheme`
  - `BrandMark` from `./components/BrandMark`
  - `Navbar` from `./components/Navbar`
  - `HeroSection` from `./components/HeroSection`
  - `QuickCapturePlayground` from `./components/QuickCapturePlayground`
  - `ScenarioShowcase` from `./components/ScenarioShowcase`
  - `PrivacyBackupSection` from `./components/PrivacyBackupSection`
- Produces:
  - `export function DownloadFooter(): ReactElement`
  - `export function App(): ReactElement`
  - Root React 19 mount in `src/main.tsx` importing `./styles/global.css`

**Layout & Aesthetic Requirements:**
- `DownloadFooter.tsx`:
  - Distinct compact framed CTA band (`.surface-card rounded-2xl p-8 md:p-10`, same active theme) with headline `Ready for faster daily capture?`, short 13-word line `Download the Windows x64 portable executable from GitHub Releases. No installer required.`, and the exact consistent CTAs: `Download for Windows` (`EXTERNAL_URLS.releases`) + `View on GitHub` (`EXTERNAL_URLS.repo`).
  - Clean single-row footer below with `BrandMark` (size 22) + `"KlipStash"`, short plain note `"Local-first Windows quick capture and visual research vault"`, and direct links (`GitHub Releases`, `Source Repository`).
  - NO version footer stamps (`v1.0.0`, `Build 0048`), NO fake social links, NO locale/time strip, NO em-dashes.
- `App.tsx`:
  - Wires `const { theme, toggleTheme } = useTheme()`, skip-to-content link (`sr-only focus:not-sr-only`), `<Navbar theme={theme} onToggleTheme={toggleTheme} />`, `<main id="main-content">` containing `<HeroSection><QuickCapturePlayground /></HeroSection>`, `<ScenarioShowcase />`, `<PrivacyBackupSection />`, and `<DownloadFooter />`.
- `main.tsx`:
  - Imports `./styles/global.css` first, mounts `<StrictMode><App /></StrictMode>` into `#root`.

- [ ] **Step 1: Implement `src/components/DownloadFooter.tsx`, `src/App.tsx`, and `src/main.tsx`**

`src/components/DownloadFooter.tsx`:
```tsx
import { type ReactElement } from 'react'
import { Download, Github } from 'lucide-react'
import { EXTERNAL_URLS } from '../types'
import { BrandMark } from './BrandMark'

export function DownloadFooter(): ReactElement {
  return (
    <footer
      className="mx-auto w-full max-w-7xl border-t px-4 pt-16 pb-12 sm:px-6 md:pt-20 lg:px-8"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="surface-card rounded-2xl p-8 md:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[54ch]">
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Ready for faster daily capture?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Download the Windows x64 portable executable from GitHub Releases. No installer
              required.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={EXTERNAL_URLS.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-11 px-5 text-sm"
            >
              <Download size={16} strokeWidth={1.75} />
              <span>Download for Windows</span>
            </a>
            <a
              href={EXTERNAL_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-11 px-4 text-sm"
            >
              <Github size={16} strokeWidth={1.75} />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className="mt-10 flex flex-col items-start justify-between gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
      >
        <div className="flex items-center gap-2.5">
          <BrandMark size={22} />
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            KlipStash
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
            Local-first Windows visual research vault
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={EXTERNAL_URLS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            GitHub Releases
          </a>
          <a
            href={EXTERNAL_URLS.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Source Repository
          </a>
        </div>
      </div>
    </footer>
  )
}
```

`src/App.tsx`:
```tsx
import { type ReactElement } from 'react'
import { useTheme } from './hooks/useTheme'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { QuickCapturePlayground } from './components/QuickCapturePlayground'
import { ScenarioShowcase } from './components/ScenarioShowcase'
import { PrivacyBackupSection } from './components/PrivacyBackupSection'
import { DownloadFooter } from './components/DownloadFooter'

export function App(): ReactElement {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-[100dvh]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--btn-primary-bg)',
          color: 'var(--btn-primary-fg)'
        }}
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <HeroSection>
          <QuickCapturePlayground />
        </HeroSection>
        <ScenarioShowcase />
        <PrivacyBackupSection />
      </main>

      <DownloadFooter />
    </div>
  )
}

export default App
```

`src/main.tsx`:
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import { App } from './App'

const rootEl = document.getElementById('root')
if (!rootEl) {
  throw new Error('Root element #root not found')
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```
- [ ] **Step 2: Run full verification suite once both builders finish**

Run:
```powershell
npm test
npm run typecheck
npm run lint
npm run build
npm audit --omit=dev --audit-level=high
```
Expected: All 5 commands exit 0 with zero errors and zero high-severity vulnerabilities.

---

### Task 8: Pre-Flight Quality, Accessibility & Visual Audit (Verifier)

- [ ] **Step 1: Mechanical Em-Dash & En-Dash Scan**
  Verify zero occurrences of `—` or `–` in `index.html`, `src/**`.
- [ ] **Step 2: Mechanical Eyebrow & Duplicate CTA Check**
  Verify uppercase micro-labels above headings <= 1 total across all sections, and all download CTAs use identical `"Download for Windows"` label.
- [ ] **Step 3: Dual-Mode Visual & Interactive Verification**
  Render built site locally (`npm run preview`) and verify in both Obsidian Dark (default) and Paper Light (toggled), at desktop (`1440px`) and mobile (`390px`):
  - Hero fits viewport cleanly without horizontal overflow.
  - Clicking `Duplicate URL` preset triggers Duplicate Link Guard and **[Open Existing]** opens the Slide-Over Detail Drawer.
  - Typing a custom GitHub or Threads URL and clicking **Save to Inbox** creates a real Smart Card in Inbox.
  - Inbox/All/Done/Pinned tabs, search filter, 1-click Copy, Pin, Mark Done, and Drawer Escape-close all work cleanly.
  - Zero console errors, zero broken images, and WCAG AA contrast across buttons and inputs in both modes.
