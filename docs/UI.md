# KlipStash Landing Page - UI & Visual System Guide

Complete visual and technical guide for the **KlipStash** landing page, interactive Quick Capture Playground, and 1080p60 Remotion product film (`ALIFKA-HUB/klipstash-landing`, live at `https://klipstash.vercel.app/`). Every screenshot below was captured directly from the production Vite 8 bundle rendered in Chromium at 2x device pixel ratio.

## 1. Visual Language: Studio Reading Atmospheric Blueprint

KlipStash pairs **Precision Craft** typography with a **Studio Reading Atmospheric Blueprint** system across Obsidian Dark (`#141416`) and Paper Sand Light (`#F4F2EC`), maintaining full visual continuity with the embedded `1080p60` Remotion Player and Windows Desktop App:

- **Three-Layer Atmospheric Backdrop (`src/components/AtmosphericBackdrop.tsx`):**
  1. Warm radial amber studio spotlights (`--atmo-spotlight-hero`, `--atmo-spotlight-secondary`) behind the Hero Stage, product film, and closing command deck.
  2. Airy masked `96px` architectural blueprint grid (`.atmo-grid-pattern`) paired with quiet outer `max-w-7xl` vertical guide rails.
  3. Viewport-fixed `2.6%` SVG fractal-noise film grain (`.film-grain-overlay`, `position: fixed; inset: 0; pointer-events: none`) for subtle physical materiality without scrolling repaints.
- **Double-Bezel (Doppelrand) Hardware Enclosures (`src/components/DoubleBezel.tsx`):** Major interactive workspaces, the 16:9 Cinema Stage, Bento Scenario cards, Privacy Ledger cards, and the Download Command Deck sit inside nested machined enclosures (`rounded-[2rem]` outer hairline shell `.double-bezel-shell` + concentric inner core `.double-bezel-core` with top specular highlight).
- **Strict Blur Discipline:** `backdrop-filter` is applied exclusively to sticky/fixed navigation chrome (`.nav-island-glass` and `.mobile-menu-glass`) and never to scrolling containers.
- **Ultra-Light Iconography:** Standardized across every landing and Remotion component on `@phosphor-icons/react` (`weight="light"`).
- **Button-in-Button Pill CTAs (`src/components/PillCta.tsx`):** Fully rounded pill CTAs (`rounded-full`) with nested circular trailing icon wells that shift diagonally on hover with custom cubic-bezier physics (`cubic-bezier(0.32, 0.72, 0, 1)`).

### Brand Mark ("Clipped Card / Subtle K")

- **Geometry:** Warm Charcoal squircle (`#141416`, border `#2E2E35`), vertical Warm Off-White card monolith (`#E8E6E1`) on the left, and a symmetric 45-degree Muted Amber wedge (`#E09132`) on the right.
- **Implementation:** `src/components/BrandMark.tsx`, `src/remotion/primitives/AnimatedBrandMark.tsx`, and `public/favicon.svg`.

### Studio Reading & Atmospheric Color Tokens

Source of truth: `src/styles/tokens.css`.

| CSS Token | Studio Dark (`data-theme="dark"`) | Paper Light (`data-theme="light"`) | UI Role |
|---|---|---|---|
| `--bg-canvas` | `#141416` | `#F4F2EC` | Main page canvas (anti-halation charcoal / warm paper) |
| `--bg-surface` | `#1C1C20` | `#FBFBF9` | Double-Bezel core surfaces, Masonry cards, drawer, control bar |
| `--bg-subtle` | `#242429` | `#EAE7DF` | Tag chips, recessed trays, hover backgrounds |
| `--bg-elevated` | `#242429` | `#FFFFFF` | Spotlight capture deck, undo toast, elevated controls |
| `--bg-nav-glass` | `rgba(24, 24, 28, 0.76)` | `rgba(251, 251, 249, 0.78)` | Floating Fluid Island sticky pill navbar |
| `--bg-mobile-menu` | `rgba(20, 20, 22, 0.90)` | `rgba(244, 242, 236, 0.92)` | Full-screen mobile staggered glass menu overlay |
| `--bg-bezel-shell` | `rgba(255, 255, 255, 0.03)` | `rgba(35, 34, 32, 0.035)` | Outer Double-Bezel tray enclosure tint |
| `--border-bezel-outer` | `rgba(255, 255, 255, 0.085)` | `rgba(35, 34, 32, 0.08)` | Outer Double-Bezel and Floating Nav hairline |
| `--atmo-spotlight-hero` | `rgba(224, 145, 50, 0.14)` | `rgba(184, 107, 17, 0.10)` | Top radial amber spotlight mesh |
| `--atmo-grid-line` | `rgba(232, 230, 225, 0.026)` | `rgba(35, 34, 32, 0.036)` | Masked 96px architectural blueprint grid |
| `--atmo-rail-line` | `rgba(232, 230, 225, 0.04)` | `rgba(35, 34, 32, 0.048)` | Quiet outer max-w-7xl vertical guide rails |
| `--border-subtle` | `#2E2E35` | `#DFDCD2` | Inner core and divider hairlines |
| `--border-strong` | `#3F3F49` | `#CBC6B8` | Active controls, inputs, focus frames |
| `--text-primary` | `#E8E6E1` | `#232220` | Headings and primary body copy |
| `--text-secondary` | `#9F9DA6` | `#65635D` | Subtext, descriptions, navigation labels |
| `--text-muted` | `#72707A` | `#8A867E` | Timestamps, domains, keycap hints, crosshairs |
| `--accent` | `#E09132` | `#B86B11` | Muted Amber brand accent |
| `--accent-soft` | `rgba(224, 145, 50, 0.14)` | `rgba(184, 107, 17, 0.12)` | Active pills, icon wells, and Duplicate Guard tint |
| `--accent-text` | `#EBB063` | `#9A570B` | High-contrast amber text |
| `--btn-primary-bg` / `-fg` | `#E09132` / `#141416` (7.20:1) | `#9A570B` / `#FBFBF9` (5.45:1) | WCAG AA primary Pill CTA buttons |
| `--danger` | `#E26D6D` | `#C43D3D` | Delete actions and validation errors |

### Offline Typography & Corner Radius Scale

- **UI & Reading Font:** `Plus Jakarta Sans Variable` (`@fontsource-variable/plus-jakarta-sans`), bundled locally with zero external font requests.
- **Technical & Metadata Font:** `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`) for `<kbd>` keycaps, section indices, GitHub stars, canonical URL keys, timecodes, and backup tree paths.
- **Radius Scale:** `rounded-full` (`9999px`) for Floating Island Navbar, Pill CTAs, Eyebrow markers, keycaps, filter tabs, and film chapter controls; `rounded-xl` / `rounded-2xl` (`12px-16px`) for recessed trays and Smart Link Cards; concentric `rounded-[2rem]` (`32px`) outer shell + `calc(2rem - 0.5rem)` (`24px`) inner core for all Double-Bezel enclosures.

## 2. Visual Walkthrough (Dark, Paper Light & Mobile)

### Hero & Unified Double-Bezel Desktop Stage (Dark Default)

![Landing Page Hero, Floating Fluid Island Navbar, Atmospheric Blueprint Backdrop, and Unified Double-Bezel Desktop Stage in Studio Reading Dark Mode](./screenshots/landing-hero-dark.png)

### Hero & Unified Double-Bezel Desktop Stage (Paper Sand Light)

![Landing Page Hero and Unified Double-Bezel Desktop Stage in Paper Sand Light Mode](./screenshots/landing-hero-light.png)

### Mobile Responsive Viewport (390x844)

![Landing Page Mobile Viewport at 390x844 showing single-column collapse, Floating Island Navbar with morph menu toggle, and zero horizontal overflow](./screenshots/landing-mobile-dark.png)

### 1080p60 Remotion Product Film Cinema Stage

![Remotion 1080p60 Interactive Showcase framed inside a Double-Bezel Cinema Stage with rounded-full Play controls, timecode, and 5-chapter scrubber bar](./screenshots/landing-remotion-dark.png)

### Real-World Scenarios Asymmetric Double-Bezel Bento Grid

![Real-World Scenarios Double-Bezel Bento Grid highlighting GitHub Smart Cards, Threads Fallback, Canonical URL Normalization Pipeline in Live Duplicate Guard, and Vault Triage](./screenshots/landing-scenarios-dark.png)

### Local-First Privacy Architectural Ledger

![Local-First Privacy Double-Bezel Ledger showing klipstash-backup.zip archive verification chips and 2x2 hardware guarantee cards](./screenshots/landing-privacy-footer-dark.png)

## 3. Section & Component Inventory

| Section / Anchor | Primary Source Files | Features & Interactive Behavior |
|---|---|---|
| **Atmospheric Backdrop** | `src/components/AtmosphericBackdrop.tsx`, `src/styles/global.css` | 3-layer Studio Reading backdrop: radial amber spotlight domes, airy masked 96px architectural blueprint grid + quiet outer rails, and viewport-fixed 2.6% film-grain overlay. |
| **Floating Fluid Island Navbar** | `src/components/Navbar.tsx`, `src/components/BrandMark.tsx`, `src/components/PillCta.tsx` | Detached `sticky top-6` glass capsule (`rounded-full`), generously spaced section anchor links, Dark/Light theme switcher, Button-in-Button `Download for Windows` CTA, and mobile 2-line hamburger-to-X morph revealing a staggered full-screen glass menu. |
| **Centered Hero & Unified Playground Stage** (`#playground`) | `src/components/HeroSection.tsx`, `src/components/QuickCapturePlayground.tsx`, `src/components/DoubleBezel.tsx`, `src/components/SectionEyebrow.tsx` | Spacious centered editorial hero (`pt-20 md:pt-32`) flowing into a unified `max-w-7xl` Double-Bezel Desktop Stage with minimalist window chrome, a serene centered Spotlight Quick Capture card + single-row preset pills, and a `24px`-gutter 3-column Masonry Vault + Slide-Over Detail Panel. |
| **Remotion 1080p60 Cinema Stage** (`#demo-film`) | `src/components/RemotionShowcaseSection.tsx`, `src/components/RemotionPlayerFrame.tsx` | Gallery-spaced (`py-28 sm:py-36 md:py-44`) Double-Bezel `16:9` Cinema Stage with code-split `React.lazy` `@remotion/player`, `<Suspense>` poster fallback (`public/media/klipstash-poster.png`), live Dark/Light sync, `initiallyMuted` autoplay with `prefers-reduced-motion` guard, and `rounded-full` chapter-jump controls. |
| **Real-World Scenarios Bento** (`#scenarios`) | `src/components/ScenarioShowcase.tsx`, `src/components/SmartLinkCard.tsx` | Spacious asymmetric `7/5 + 5/7` Double-Bezel bento grid (`gap-8 lg:gap-10`, `p-7 sm:p-9 lg:p-10`) featuring GitHub Smart Cards, Threads/X login-wall fallback, a clean Canonical URL Normalization Pipeline inside Live Duplicate Link Guard, and Inbox Triage + 480px Drawer. |
| **Local-First Privacy & Command Deck Footer** (`#privacy`) | `src/components/PrivacyBackupSection.tsx`, `src/components/DownloadFooter.tsx`, `src/components/RevealOnScroll.tsx` | Sticky left `klipstash-backup.zip` Double-Bezel archive ledger paired (`gap-14 lg:gap-20`) with `2x2` Double-Bezel guarantee cards (`gap-7 sm:gap-8`), and a radial-lit Download Command Deck with Button-in-Button Pill CTAs. |

## 4. Remotion 1080p60 Product Film Storyboard

Composition source: `src/remotion/timeline.ts`, `src/remotion/KlipStashLaunchFilm.tsx`, and `src/remotion/Root.tsx`.

- **Format:** `1920x1080` @ `60fps`, total `1080` frames (`18.00s`), `TRANSITION_FRAMES = 18` (`0.30s` TransitionSeries overlap across 4 cuts). Also registers `KlipStashVerticalReel` (`1080x1920`) and `KlipStashSquareCut` (`1080x1080`) social cuts under `Social/`.
- **Motion Contract:** Strictly frame-driven via `useCurrentFrame()`, `interpolate()`, and `spring()` with zero CSS transitions or CSS keyframe animations inside `src/remotion/**`, using unified `@phosphor-icons/react` (`weight="light"`) iconography.
- **Theme Parity:** Both `KlipStashLaunchFilm` (Studio Dark) and `KlipStashLaunchFilmLight` (Paper Sand Light) are registered in `src/remotion/Root.tsx` and synced live with the landing page theme toggle.

| Chapter | Scene Component | Duration | Start / Seek Frame | Visual Highlights |
|---|---|---:|---:|---|
| **1 Capture** | `src/remotion/scenes/IntroHotkeyScene.tsx` | 216f (3.6s) | `0` / `0` | Spring-animated `BrandMark`, headline `Catch fast. Find anytime.`, and `Ctrl+Shift+Space` keycap press |
| **2 Smart Cards** | `src/remotion/scenes/QuickCaptureScene.tsx` | 240f (4.0s) | `198` / `216` | Frosted-glass `SpotlightShell`, typing `https://github.com/vercel/ai #ai-sdk`, and GitHub card enrichment (`14.8k` stars) |
| **3 Duplicates** | `src/remotion/scenes/DuplicateGuardScene.tsx` | 216f (3.6s) | `420` / `438` | Threads `@design_notes` login-wall resilient card plus Amber Duplicate Guard banner (`Already saved` -> `Open Existing`) |
| **4 Vault** | `src/remotion/scenes/VaultTriageScene.tsx` | 252f (4.2s) | `618` / `636` | Masonry Vault `Inbox -> Done` triage transition and 480px Slide-Over Detail Drawer reveal |
| **5 Privacy** | `src/remotion/scenes/LocalPrivacyOutroScene.tsx` | 228f (3.8s) | `852` / `870` | Local SQLite WASM `vault.db` + portable `.zip` backup architecture and closing brand lockup |

## 5. Accessibility, Performance & Motion Standards

- **GPU-Safe Choreography:** `RevealOnScroll` animates exclusively `transform` and `opacity` via native `IntersectionObserver` with `cubic-bezier(0.32, 0.72, 0, 1)` (trigger-once, SSR-safe).
- **Reduced Motion:** `RevealOnScroll` reveals immediately without translation when `(prefers-reduced-motion: reduce)` is active, and `RemotionPlayerFrame` pauses initial autoplay while keeping manual Play, Replay, and chapter seek controls active.
- **Reduced Transparency:** Floating Island Navbar and mobile menu glass overlays fall back to solid `var(--bg-surface)` when `(prefers-reduced-transparency: reduce)` is active.
- **Keyboard & Screen Reader Support:** All interactive controls preserve high-contrast `:focus-visible` outlines, explicit `aria-label` / `aria-expanded` / `aria-pressed` states, `Escape` closing for the mobile menu and detail drawer, and `aria-live="polite"` Playground feedback announcements.
