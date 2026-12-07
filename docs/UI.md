# KlipStash Landing Page - UI & Visual System Guide

Complete visual and technical guide for the **KlipStash** landing page, interactive Quick Capture Playground, and 1080p60 Remotion product film (`ALIFKA-HUB/klipstash-landing`). Every screenshot below was captured directly from the production Vite 8 bundle rendered in Chromium at 2x device pixel ratio.

## 1. Visual Language: Studio Reading & Hybrid Surface

KlipStash pairs **Precision Craft** typography with a **Hybrid Surface** materiality model:

- **Subtle Frosted Glass (`--bg-nav-glass`, `--bg-popup-glass`):** Used on the sticky navigation bar and the Spotlight Quick Capture Playground box with hairline `1px` borders and soft backdrop blur so capture controls float cleanly above the reading canvas.
- **Solid Matte (`.surface-card`):** Used across content sections, Masonry vault cards, scenario bento tiles, and privacy cards to prevent dark-mode halation and preserve warm paper readability in light mode.

### Brand Mark ("Clipped Card / Subtle K")

- **Geometry:** Warm Charcoal squircle (`#141416`, border `#2E2E35`), vertical Warm Off-White card monolith (`#E8E6E1`) on the left, and a symmetric 45-degree Muted Amber wedge (`#E09132`) on the right.
- **Implementation:** `src/components/BrandMark.tsx`, `src/remotion/primitives/AnimatedBrandMark.tsx`, and `public/favicon.svg`.

### Studio Reading Color Tokens

Source of truth: `src/styles/tokens.css`.

| CSS Token | Studio Dark (`data-theme="dark"`) | Paper Light (`data-theme="light"`) | UI Role |
|---|---|---|---|
| `--bg-canvas` | `#141416` | `#F4F2EC` | Main page canvas (anti-halation charcoal / warm paper) |
| `--bg-surface` | `#1C1C20` | `#FBFBF9` | Section cards, Masonry cards, drawer, control bar |
| `--bg-subtle` | `#242429` | `#EAE7DF` | Tag chips, smart link cards, hover backgrounds |
| `--bg-elevated` | `#242429` | `#FFFFFF` | Elevated controls, undo toast, floating dialogs |
| `--bg-popup-glass` | `rgba(24, 24, 28, 0.86)` | `rgba(251, 251, 249, 0.88)` | Frosted glass Spotlight Quick Capture box |
| `--bg-nav-glass` | `rgba(20, 20, 22, 0.86)` | `rgba(244, 242, 236, 0.86)` | Sticky frosted glass navigation bar |
| `--border-subtle` | `#2E2E35` | `#DFDCD2` | Hairline `1px` card and divider borders |
| `--border-strong` | `#3F3F49` | `#CBC6B8` | Active borders, modals, focus frames |
| `--text-primary` | `#E8E6E1` | `#232220` | Headings and primary body copy |
| `--text-secondary` | `#9F9DA6` | `#65635D` | Subtext, descriptions, navigation labels |
| `--text-muted` | `#72707A` | `#8A867E` | Timestamps, domains, keycap hints |
| `--accent` | `#E09132` | `#B86B11` | Muted Amber brand accent |
| `--accent-soft` | `rgba(224, 145, 50, 0.14)` | `rgba(184, 107, 17, 0.12)` | Active pills and Duplicate Guard banner tint |
| `--accent-text` | `#EBB063` | `#9A570B` | High-contrast amber text |
| `--btn-primary-bg` / `-fg` | `#E09132` / `#141416` (7.20:1) | `#9A570B` / `#FBFBF9` (5.45:1) | WCAG AA primary CTA buttons |
| `--danger` | `#E26D6D` | `#C43D3D` | Delete actions and validation errors |

### Offline Typography & Corner Radius Scale

- **UI & Reading Font:** `Plus Jakarta Sans Variable` (`@fontsource-variable/plus-jakarta-sans`), bundled locally with zero external font requests.
- **Technical & Metadata Font:** `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`) for `<kbd>` keycaps, GitHub stars, domains, timecodes, and backup tree paths.
- **Radius Scale:** `rounded-md` (`6px`) for badges and keycaps, `rounded-lg` (`8px`) for inputs and buttons, `rounded-xl` (`12px`) for Smart Link Cards, and `rounded-2xl` (`16px`) for Spotlight boxes, Vault cards, and Bento tiles.

## 2. Visual Walkthrough (Dark, Paper Light & Mobile)

### Hero & Interactive Quick Capture Playground (Dark Default)

![Landing Page Hero and Interactive Quick Capture Playground in Studio Reading Dark Mode](./screenshots/landing-hero-dark.png)

### Hero & Interactive Quick Capture Playground (Paper Sand Light)

![Landing Page Hero and Interactive Quick Capture Playground in Paper Sand Light Mode](./screenshots/landing-hero-light.png)

### Mobile Responsive Viewport (390x844)

![Landing Page Mobile Viewport at 390x844 showing single-column collapse and zero horizontal overflow](./screenshots/landing-mobile-dark.png)

### 1080p60 Remotion Product Film Showcase

![Remotion 1080p60 Interactive Showcase with Play controls, timecode, and 5-chapter scrubber bar](./screenshots/landing-remotion-dark.png)

### Real-World Scenarios Asymmetric Bento Grid

![Real-World Scenarios Bento Grid highlighting GitHub Smart Cards, Threads Fallback, Duplicate Guard, and Vault Triage](./screenshots/landing-scenarios-dark.png)

### Local-First Privacy, Backup Archive Tree & Download Footer

![Local-First Privacy guarantees, SQLite backup archive tree, and Windows Portable Download Footer](./screenshots/landing-privacy-footer-dark.png)

## 3. Section & Component Inventory

| Section / Anchor | Primary Source Files | Features & Interactive Behavior |
|---|---|---|
| **Sticky Navbar** | `src/components/Navbar.tsx`, `src/components/BrandMark.tsx` | Brand mark, section anchor links (`Playground`, `Demo Film`, `Scenarios`, `Privacy`), Dark/Light theme switcher, and `Download for Windows` CTA to GitHub Releases. |
| **Hero & Quick Capture Playground** (`#playground`) | `src/components/HeroSection.tsx`, `src/components/QuickCapturePlayground.tsx`, `src/components/SmartLinkCard.tsx`, `src/components/SourceBadge.tsx` | Live browser simulation: `Ctrl+Shift+Space` or `/` focuses Spotlight capture, 5 interactive presets (`GitHub Repo`, `Duplicate URL`, `Threads Quote`, `YouTube Talk`, `Screenshot Clip`), real-time URL / `#tag` / duplicate detection, `Inbox / All / Done / Pinned` triage, search, 1-click Copy, 5-second Undo Delete, and Slide-Over Detail Drawer. |
| **Remotion 1080p60 Showcase** (`#demo-film`) | `src/components/RemotionShowcaseSection.tsx`, `src/components/RemotionPlayerFrame.tsx` | Code-split `React.lazy` `@remotion/player` chunk with `<Suspense>` poster fallback (`public/media/klipstash-poster.png`), live Dark/Light theme sync, `initiallyMuted` autoplay with `prefers-reduced-motion` guard, timecode readout, timeline scrub bar, and 5 chapter-jump buttons seeking past incoming transitions. |
| **Real-World Scenarios** (`#scenarios`) | `src/components/ScenarioShowcase.tsx` | Asymmetric `7/5 + 5/7` bento grid demonstrating GitHub REST API smart cards, Threads/X login-wall fallback cards, Live Duplicate Link Guard, and Inbox Triage + Smart Clamp + 480px Drawer. |
| **Local-First Privacy & Footer** (`#privacy`) | `src/components/PrivacyBackupSection.tsx`, `src/components/DownloadFooter.tsx` | Archive tree preview of `klipstash-backup.zip` (`vault.db`, `attachments/`, `manifest.json`), four local-first privacy guarantees, and final Windows 10/11 x64 Portable `.exe` download section. |

## 4. Remotion 1080p60 Product Film Storyboard

Composition source: `src/remotion/timeline.ts`, `src/remotion/KlipStashLaunchFilm.tsx`, and `src/remotion/Root.tsx`.

- **Format:** `1920x1080` @ `60fps`, total `1080` frames (`18.00s`), `TRANSITION_FRAMES = 18` (`0.30s` TransitionSeries overlap across 4 cuts).
- **Motion Contract:** Strictly frame-driven via `useCurrentFrame()`, `interpolate()`, and `spring()` with zero CSS transitions or CSS keyframe animations inside `src/remotion/**`.
- **Theme Parity:** Both `KlipStashLaunchFilm` (Studio Dark) and `KlipStashLaunchFilmLight` (Paper Sand Light) are registered in `src/remotion/Root.tsx` and synced live with the landing page theme toggle.

| Chapter | Scene Component | Duration | Start / Seek Frame | Visual Highlights |
|---|---|---:|---:|---|
| **1 Capture** | `src/remotion/scenes/IntroHotkeyScene.tsx` | 216f (3.6s) | `0` / `0` | Spring-animated `BrandMark`, headline `Catch fast. Find anytime.`, and `Ctrl+Shift+Space` keycap press |
| **2 Smart Cards** | `src/remotion/scenes/QuickCaptureScene.tsx` | 240f (4.0s) | `198` / `216` | Frosted-glass `SpotlightShell`, typing `https://github.com/vercel/ai #ai-sdk`, and GitHub card enrichment (`14.8k` stars) |
| **3 Duplicates** | `src/remotion/scenes/DuplicateGuardScene.tsx` | 216f (3.6s) | `420` / `438` | Threads `@design_notes` login-wall resilient card plus Amber Duplicate Guard banner (`Already saved` -> `Open Existing`) |
| **4 Vault** | `src/remotion/scenes/VaultTriageScene.tsx` | 252f (4.2s) | `618` / `636` | Masonry Vault `Inbox -> Done` triage transition and 480px Slide-Over Detail Drawer reveal |
| **5 Privacy** | `src/remotion/scenes/LocalPrivacyOutroScene.tsx` | 228f (3.8s) | `852` / `870` | Local SQLite WASM `vault.db` + portable `.zip` backup architecture and closing brand lockup |

## 5. Accessibility & Motion Standards

- **Reduced Motion:** `RemotionPlayerFrame` reads `(prefers-reduced-motion: reduce)` and pauses initial autoplay when enabled, while keeping manual Play, Replay, and chapter seek controls active.
- **Reduced Transparency:** Frosted glass surfaces fall back to crisp solid surfaces when `(prefers-reduced-transparency: reduce)` is active.
- **Keyboard & Screen Reader Support:** All interactive controls preserve high-contrast `:focus-visible` outlines, explicit `aria-label` / `aria-pressed` states, and `aria-live="polite"` Playground feedback announcements.
