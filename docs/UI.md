# KlipStash Landing Page - UI & Visual System Guide

## 1. Capture First

The first action is trying Quick Capture. Download links stay in the sticky header and the footer. The page uses a 1200px container with 20px to 32px gutters, a centered headline and a 960px capture area. Sections are separated by 96px to 120px on desktop and 72px on mobile. The film, feature preview and capture panel each use one surface. Inbox entries and privacy benefits use separators.

### Brand Mark ("Clipped Card / Subtle K")

- **Geometry:** Warm Charcoal squircle (`#141416`, border `#2E2E35`), vertical Warm Off-White card monolith (`#E8E6E1`) on the left, and a symmetric 45-degree Muted Amber wedge (`#E09132`) on the right.
- **Implementation:** `src/components/BrandMark.tsx`, `src/remotion/primitives/AnimatedBrandMark.tsx`, and `public/favicon.svg`.

### Studio Reading & Atmospheric Color Tokens

Source of truth: `src/styles/tokens.css`.

| CSS Token | Studio Dark (`data-theme="dark"`) | Paper Light (`data-theme="light"`) | UI Role |
|---|---|---|---|
| `--bg-canvas` | `#141416` | `#F4F2EC` | Main page canvas (anti-halation charcoal / warm paper) |
| `--bg-surface` | `#1C1C20` | `#FBFBF9` | Capture surface, feature preview and control bar |
| `--bg-subtle` | `#242429` | `#EAE7DF` | Tag chips, recessed trays, hover backgrounds |
| `--bg-elevated` | `#242429` | `#FFFFFF` | Spotlight capture deck, undo toast, elevated controls |
| `--bg-nav-glass` | `rgba(24, 24, 28, 0.76)` | `rgba(251, 251, 249, 0.78)` | Sticky navigation |
| `--bg-mobile-menu` | `rgba(20, 20, 22, 0.90)` | `rgba(244, 242, 236, 0.92)` | Full-screen mobile staggered glass menu overlay |
| `--bg-bezel-shell` | `rgba(255, 255, 255, 0.03)` | `rgba(35, 34, 32, 0.035)` | Outer Double-Bezel tray enclosure tint |
| `--border-bezel-outer` | `rgba(255, 255, 255, 0.085)` | `rgba(35, 34, 32, 0.08)` | Optional bezel hairline |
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
| `--btn-primary-bg` / `-fg` | `#E09132` / `#141416` (7.20:1) | `#9A570B` / `#FBFBF9` (5.45:1) | WCAG AA primary buttons |
| `--danger` | `#E26D6D` | `#C43D3D` | Delete actions and validation errors |

### Offline Typography & Corner Radius Scale

- **UI & Reading Font:** `Plus Jakarta Sans Variable` (`@fontsource-variable/plus-jakarta-sans`), bundled locally with zero external font requests.
- **Technical & Metadata Font:** `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`) for `<kbd>` keycaps, GitHub stars, canonical URL keys, timecodes, and backup tree paths.
- **Radius scale** uses 8px controls, a 14px video frame and 16px capture and feature panels.

## 2. Chromium screenshots

![Quick Capture and Inbox in dark mode](./screenshots/landing-hero-dark.png)

![Quick Capture and Inbox in light mode](./screenshots/landing-hero-light.png)

![Mobile layout at 390x844](./screenshots/landing-mobile-dark.png)

![Product film and chapters](./screenshots/landing-remotion-dark.png)

![Feature tabs and Smart Links preview](./screenshots/landing-scenarios-dark.png)

![Privacy benefits and download](./screenshots/landing-privacy-footer-dark.png)

## 3. Interaction guide

- Use Ctrl+Shift+Space or / outside an editor to focus Quick Capture. No input is focused on page load.
- Choose one of five samples or enter your own text. The screenshot control stages a sample image. Refreshing or resetting discards demo changes.
- Save with Ctrl+Enter or Save to Inbox. Search and tag filters clear. Pinned clips stay first and the new row is highlighted for 2400ms.
- Open a row with a click, Enter or Space. The detail drawer contains links, tags and actions. Escape closes it. Deleting offers Undo for five seconds.
- Smart Links is the default feature. Switch with a click, Left, Right, Home or End. The four previews share one grid area to avoid changes in page height. Tabs wrap into two columns on narrow screens.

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

- **Reduced Motion:** Feature tabs skip the 180ms fade when reduced motion is active, and `RemotionPlayerFrame` pauses initial autoplay while keeping manual Play, Replay, and chapter seek controls active.
- **Reduced Transparency:** Sticky navigation and mobile menu glass overlays fall back to solid `var(--bg-surface)` when `(prefers-reduced-transparency: reduce)` is active.
- **Keyboard & Screen Reader Support:** All interactive controls preserve high-contrast `:focus-visible` outlines, explicit `aria-label` / `aria-expanded` / `aria-pressed` states, `Escape` closing for the mobile menu and detail drawer, and `aria-live="polite"` Playground feedback announcements.
