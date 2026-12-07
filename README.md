# KlipStash Landing Page

[![Landing Page CI](https://github.com/ALIFKA-HUB/klipstash-landing/actions/workflows/ci.yml/badge.svg)](https://github.com/ALIFKA-HUB/klipstash-landing/actions/workflows/ci.yml)

Marketing landing page, live in-browser Quick Capture Playground, and interactive 1080p60 Remotion product film for [KlipStash](https://github.com/ALIFKA-HUB/klipstash), the local-first Windows visual research vault.

- Live Website (Vercel): https://klipstash.vercel.app/
- Mirror (GitHub Pages): https://alifka-hub.github.io/klipstash-landing/
- Desktop App Repository: https://github.com/ALIFKA-HUB/klipstash
- Latest Windows Portable Release: https://github.com/ALIFKA-HUB/klipstash/releases/latest
- Complete UI & Remotion Visual Guide: [docs/UI.md](docs/UI.md)

## Visual Showcase

### Hero & Live Quick Capture Playground (Studio Reading Dark)

![KlipStash Landing Hero and Quick Capture Playground](docs/screenshots/landing-hero-dark.png)

### 1080p60 Remotion Product Film Showcase

![KlipStash 1080p60 Remotion Interactive Showcase](docs/screenshots/landing-remotion-dark.png)

### Real-World Research Scenarios Bento

![KlipStash Real-World Scenarios Bento Grid](docs/screenshots/landing-scenarios-dark.png)

See [docs/UI.md](docs/UI.md) for Paper Sand Light mode, 390x844 mobile viewport screenshots, local-first backup archive views, full CSS token tables, and the 5-chapter Remotion 1080p60 storyboard.

## Key Features

- **Interactive Quick Capture Playground:** Try KlipStash directly in the browser with client-side URL detection, inline `#tag` extraction, GitHub repository smart cards, login-wall resilient Threads `@handle` cards, normalized Duplicate Link Guard alerts, adaptive Masonry vault triage (`Inbox` / `Done` / `Pinned`), and a slide-over detail drawer.
- **1080p60 Remotion Product Film (`#demo-film`):** Five-scene Full HD (`1920x1080`, `60fps`, `1080` frames / `18.00s`) showcase built with Remotion 4 (`4.0.548`) and embedded via a lazy code-split `@remotion/player` chunk (`RemotionPlayerFrame`). Includes live Dark / Paper Light theme synchronization, muted autoplay with `prefers-reduced-motion` support, interactive timeline scrubbing, and five chapter-jump buttons that seek cleanly past incoming transitions.
- **Studio Reading Dark & Paper Sand Light Themes:** Eye-comfort Obsidian Charcoal dark default paired with Paper Sand light parity and offline bundled variable fonts (`@fontsource-variable/plus-jakarta-sans` and `@fontsource-variable/jetbrains-mono`).

## Studio Reading Color Tokens

| Role | Studio Dark (`data-theme="dark"`) | Paper Light (`data-theme="light"`) |
|---|---|---|
| Canvas | `#141416` | `#F4F2EC` |
| Surface | `#1C1C20` | `#FBFBF9` |
| Elevated / Subtle | `#242429` | `#EAE7DF` |
| Border Subtle | `#2E2E35` | `#DFDCD2` |
| Primary Text | `#E8E6E1` | `#232220` |
| Secondary Text | `#9F9DA6` | `#65635D` |
| Brand Accent | `#E09132` | `#B86B11` |

## Local Development

```bash
npm install
npm run dev
```

## Remotion 1080p60 Product Film Commands

All Remotion compositions live under `src/remotion/` and load bundled `@fontsource-variable` fonts offline via `src/remotion/index.ts`.

```bash
# Open Remotion Studio preview for all 9 compositions (16:9 launch films, 5 scenes, and 9:16 + 1:1 social cuts)
npm run remotion:studio

# Render the 1920x1080 poster still used as the lazy player fallback
npm run remotion:still

# Render the full 1920x1080 @ 60fps H.264 HD MP4 to out/klipstash-demo-1080p.mp4 (gitignored)
npm run remotion:render

# Render 9:16 Vertical Reel (1080x1920 @ 60fps, 12.00s) for Reels, Shorts, and TikTok
npm run remotion:render:vertical
npm run remotion:still:vertical

# Render 1:1 Square Cut (1080x1080 @ 60fps, 12.00s) for Threads, X, and LinkedIn
npm run remotion:render:square
npm run remotion:still:square

# List all 9 registered Remotion compositions via CLI
npx remotion compositions src/remotion/index.ts
```

## Deployment (Vercel & GitHub Pages)

- **Vercel (Root Path `/`):** `vercel.json` configures the Vite preset, immutable `Cache-Control` for `/assets/*`, and strict security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`). Connect the repository in Vercel with the default `npm run build` command and `dist` output directory.
- **GitHub Pages (Subpath `/klipstash-landing/`):** `vite.config.ts` reads `VITE_BASE_PATH` (default `/`), and `RemotionShowcaseSection` resolves poster media via `import.meta.env.BASE_URL`. To test a subpath build locally:

```bash
VITE_BASE_PATH=/klipstash-landing/ npm run build
```

`.github/workflows/deploy-pages.yml` builds and validates the subpath bundle on every push to `main`. Artifact upload and Pages deployment activate automatically once GitHub Pages is enabled and repository variable `ENABLE_GITHUB_PAGES` is set to `true` (or when triggered manually via `workflow_dispatch`).

## Verification & Quality Gates

```bash
npm test
npm run typecheck
npm run lint
npm run check:copy
npm audit --omit=dev --audit-level=high
npm run build
```
