# KlipStash Remotion 1080p60 HD Product Film Plan

**Goal:** Build an interactive, Studio-editable 1920x1080 @ 60fps product film for KlipStash using Remotion 4 (`4.0.548`) embedded directly inside the landing page via `@remotion/player`, synchronized live with the Studio Reading Dark and Paper Sand Light theme toggle, with chapter-jump navigation and reproducible MP4 rendering via `@remotion/cli`.

**Architecture:** All Remotion compositions, scene primitives, and timeline contracts live under `src/remotion/`. The video canvas renders at native Full HD (`1920x1080`) and 60fps (`VIDEO_FPS = 60`), composed of five sequential chapters joined by four 18-frame `<TransitionSeries.Transition>` overlaps totaling exactly `1080` frames (`18.00` seconds). Every visual token mirrors `src/styles/tokens.css` via typed inline palette objects (`src/remotion/theme.ts`) so both `@remotion/player` in the browser and headless `npx remotion render` produce identical pixel-accurate Dark and Light renders.

**Tech Stack:** Remotion `4.0.548`, `@remotion/player` `4.0.548`, `@remotion/cli` `4.0.548`, `@remotion/transitions` `4.0.548`, React 19, TypeScript 5.9, Vite 8, bundled `@fontsource-variable/plus-jakarta-sans` and `@fontsource-variable/jetbrains-mono`.

---

## Design Read & Motion Dials

- **Design Read:** Technical desktop-tool showcase film for Windows developers and visual researchers, in KlipStash's Studio Reading precision-craft language, combining obsidian-charcoal and warm-amber dark parity with eye-comfort paper-sand light parity.
- **Motion Physics:** Tactile, disciplined spring curves (`Easing.spring({ damping: 200 })` for settled architectural glides, `Easing.spring({ damping: 14, stiffness: 220 })` for crisp mechanical keycap strikes) paired with `Easing.bezier(0.16, 1, 0.3, 1)` editorial fades. Every frame is mathematically deterministic from `useCurrentFrame()`.

---

## Non-Negotiable Remotion Engineering Rules

1. **Zero CSS Transitions or CSS Animations Inside `src/remotion/`:**
   - Never use `transition`, `animation`, `@keyframes`, or Tailwind `animate-*` classes inside any Remotion composition, scene, or primitive.
   - Every opacity, position, scale, border-highlight, and badge state change MUST be driven by `useCurrentFrame()` and `interpolate()` (with `extrapolateLeft: 'clamp'` and `extrapolateRight: 'clamp'`).
2. **Inline `interpolate()` & Transform Shorthands:**
   - Keep `interpolate()` calls inline inside JSX `style={{ ... }}` objects on animated layers.
   - Use standalone CSS properties `scale`, `translate`, and `rotate` instead of `transform: ...` strings so layers stay editable in Remotion Studio.
   - Include `output: 'perceptual-scale'` on `scale` interpolations where supported.
3. **Remotion Interactivity & Studio Editability:**
   - Use `Interactive.Div`, `Interactive.Svg`, `Interactive.Path`, and `Interactive.create()` for hero titles, brand geometry, keycap clusters, and card units so timing, keyframes, and typography remain inspectable and editable in Remotion Studio.
   - Give interactive elements literal hardcoded `name` props and inline `defaultProps` on `<Composition>` registrations.
4. **Scoped Frame Subscriptions & Dynamic `fps`:**
   - Keep `useCurrentFrame()` inside the smallest leaf component that needs frame-by-frame motion so static chrome does not unnecessarily re-render.
   - Read `fps` from `useVideoConfig()` for seconds-to-frames timing expressions inside scenes (`from`, `durationInFrames`, and keyframe windows).
5. **Studio Reading Dark & Light Theme Sync:**
   - Every composition and primitive accepts `theme: Theme` (`'dark' | 'light'`).
   - Dark Palette (Default): Canvas `#141416`, Surface `#1C1C20`, Elevated/Subtle `#242429`, Border `#2E2E35`, Strong Border `#3F3F49`, Text `#E8E6E1`, Secondary `#9F9DA6`, Muted `#72707A`, Accent `#E09132`, Primary Button FG `#141416`.
   - Light Palette (Paper Sand): Canvas `#F4F2EC`, Surface `#FBFBF9`, Subtle `#EAE7DF`, Border `#DFDCD2`, Strong Border `#CBC6B8`, Text `#232220`, Secondary `#65635D`, Muted `#8A867E`, Accent `#B86B11`, Primary Button FG `#FBFBF9`.
   - Font Stacks: `'Plus Jakarta Sans Variable', system-ui, sans-serif` (UI & display) and `'JetBrains Mono Variable', ui-monospace, monospace` (shortcuts, stars, domains, counts, file paths).
6. **Copy & Visual Hygiene:**
   - Zero em-dashes or en-dashes in any rendered text, chapter label, badge, or UI copy.
   - Zero fabricated download counts, fake testimonials, or generic SaaS buzzwords.
   - Prefer crisp Lucide glyphs (`strokeWidth={1.75}`) and the official Clipped Card / Subtle K `AnimatedBrandMark` geometry.

---

## 1920x1080 @ 60fps Five-Scene Storyboard

Total composition duration uses `<TransitionSeries>` overlap math:

`Total Frames = (216 + 240 + 216 + 252 + 228) - (4 * 18) = 1152 - 72 = 1080 frames = 18.00s @ 60fps`

| # | Chapter ID | Label | Short Label | Start Frame | Duration (Frames) | Duration (Sec) | Core Visual Beat |
|---|---|---|---|---:|---:|---:|---|
| 1 | `hotkey-capture` | Instant Hotkey Capture | Capture | `0` | `216` | `3.6s` | `AnimatedBrandMark` resolves over `StudioCanvas`; mechanical `Ctrl + Shift + Space` keycaps depress with amber glow ring; frosted-glass `SpotlightShell` scales into focus with `Catch fast. Find anytime.` |
| 2 | `smart-cards` | Platform-Aware Smart Cards | Smart Cards | `198` | `240` | `4.0s` | Live URL + `#tag` typing inside `SpotlightShell`; `vercel/ai` GitHub card resolves with `14.2k` stars and TypeScript language dot; Threads `@design_notes` resolves as a login-wall resilient local card with inline tag pills. |
| 3 | `duplicate-guard` | Zero-Friction Duplicate Guard | Duplicates | `420` | `216` | `3.6s` | Re-pasting a tracked URL triggers an inline amber Duplicate Guard ribbon showing normalized URL match (`Saved 2d ago`), preventing vault clutter without blocking the user. |
| 4 | `vault-triage` | Masonry Vault & Triage | Vault | `618` | `252` | `4.2s` | Full 3-column Masonry Vault cards stagger in; a visual research card transitions smoothly from `Inbox` to `Done` while a slide-over detail drawer glides open beside the grid. |
| 5 | `local-privacy` | Local-First & Portable Backup | Privacy | `852` | `228` | `3.8s` | Single-folder SQLite vault diagram (`klipstash.db` + `attachments/` + `.zip` backup export), `Zero cloud. Zero telemetry.` architecture readout, and closing KlipStash lockup. |

Transitions between all 5 scenes:
- 4 transitions x `18` frames (`0.30s` at 60fps) using `@remotion/transitions` (`fade()` and directional `slide({ direction: 'from-right' })` with `springTiming({ config: { damping: 200 }, durationInFrames: 18 })`).

---

## Multi-PR Execution Roadmap (PR #2 through PR #5)

### PR #2: `feat/remotion-studio-setup` (Foundation & Primitives) - Merged
- [x] **Commit 1:** `chore(remotion): install Remotion 4 stack, config, and 1080p60 film plan`
  - Exact-pinned `remotion`, `@remotion/player`, `@remotion/cli`, `@remotion/transitions` (`4.0.548`).
  - `remotion.config.ts` (`Config.setVideoImageFormat('png')`, `Config.setOverwriteOutput(true)`), `out/` in `.gitignore`, and this plan document.
- [x] **Commit 2:** `feat(remotion): add Studio Reading video theme tokens and 60fps timeline constants`
  - `src/remotion/theme.ts`: typed Dark & Light palette tokens (`getRemotionTheme` / `getVideoTheme`) + font stack constants.
  - `src/remotion/timeline.ts`: `VIDEO_WIDTH`, `VIDEO_HEIGHT`, `VIDEO_FPS`, `TRANSITION_FRAMES`, `SCENE_DURATIONS`, `FILM_CHAPTERS`, and `getTotalFilmDurationInFrames()`.
- [x] **Commit 3:** `feat(remotion): add StudioCanvas backdrop and animated BrandMark primitive`
  - `src/remotion/primitives/StudioCanvas.tsx`
  - `src/remotion/primitives/AnimatedBrandMark.tsx`
- [x] **Commit 4:** `feat(remotion): add KeycapSpring and frosted-glass SpotlightShell primitives`
  - `src/remotion/primitives/KeycapSpring.tsx`
  - `src/remotion/primitives/SpotlightShell.tsx`
- [x] **Commit 5:** `feat(remotion): add SmartCardMotion primitives for HD GitHub, Threads, and Vault cards`
  - `src/remotion/primitives/SmartCardMotion.tsx`

### PR #3: `feat/remotion-hd-product-film` (5 Scenes, Root Composition & Studio Entry) - Merged
- [x] Built Scene 1 through Scene 5 (`src/remotion/scenes/IntroHotkeyScene.tsx`, `QuickCaptureScene.tsx`, `DuplicateGuardScene.tsx`, `VaultTriageScene.tsx`, `LocalPrivacyOutroScene.tsx`).
- [x] Wired `src/remotion/KlipStashLaunchFilm.tsx` using `<TransitionSeries>` (`18`-frame transitions, exact `1080`-frame / `18.00s` duration at `60fps`).
- [x] Registered `src/remotion/Root.tsx` and offline-font `src/remotion/index.ts` (`KlipStashLaunchFilm`, `KlipStashLaunchFilmLight`, plus 5 standalone scene compositions under `Scenes`), verified via `npx remotion compositions src/remotion/index.ts`.
- [x] Added unit tests in `tests/remotionTimeline.test.ts` validating `1920x1080@60fps`, `1080`-frame timeline continuity, and Dark/Light theme token parity.

### PR #4: `feat/landing-remotion-showcase` (Interactive Landing Page Showcase) - Merged
- [x] Built `src/utils/showcase.ts`, `src/components/RemotionPlayerFrame.tsx`, and lazy-loaded `src/components/RemotionShowcaseSection.tsx` embedding `@remotion/player` in a dedicated async Vite chunk with live Dark/Paper Light theme sync, chapter scrubber, and `prefers-reduced-motion` support.
- [x] Added `remotion:studio`, `remotion:still`, and `remotion:render` scripts; rendered `public/media/klipstash-poster.png` (`1920x1080`, frame 350) and local `out/klipstash-demo-1080p.mp4` (`1920x1080` @ `60fps`, H.264 CRF 18, gitignored).
- [x] Wired `#demo-film` into `src/App.tsx`, `src/components/Navbar.tsx`, and `src/styles/global.css`, plus `tests/showcase.test.ts`.

### PR #5: `feat/landing-qa-and-docs` (Browser QA Fixes, Security Audit & Docs) - Completed
- [x] Passed `initiallyMuted` to `<Player>` in `src/components/RemotionPlayerFrame.tsx` to eliminate browser autoplay warnings and unblock manual Play under `prefers-reduced-motion: reduce`.
- [x] Added `getChapterSeekFrame(chapter)` in `src/utils/showcase.ts` (+ tests in `tests/showcase.test.ts`) so chapter buttons seek past incoming 18-frame transitions cleanly.
- [x] Moved `@remotion/cli` to `devDependencies` so `npm audit --omit=dev --audit-level=high` reports 0 vulnerabilities.
- [x] Added root `README.md` and finalized this implementation record.
