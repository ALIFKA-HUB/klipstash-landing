# KlipStash High-End Visual Redesign Implementation Plan

**Goal:** Redesign `ALIFKA-HUB/klipstash-landing` with a Studio Reading Atmospheric Blueprint background, Floating Fluid Island navigation, Unified Double-Bezel Playground Stage, Phosphor Light iconography, and GPU-safe choreography across 4 staged Pull Requests.

**Architecture:** Pure CSS custom cubic-bezier motion (`cubic-bezier(0.32, 0.72, 0, 1)`), native `IntersectionObserver` scroll reveal, `@phosphor-icons/react` light-weight iconography, and modular Double-Bezel surface primitives layered over Dark (`#141416`) and Paper Light (`#F4F2EC`) Studio Reading tokens.

**Tech Stack:** Vite 8, React 19, TypeScript 5.9, Tailwind CSS v4, Remotion `4.0.548`, `@phosphor-icons/react`, Vitest 5.

## Global Constraints
- Copy hygiene: zero en-dashes (`\u2013`) or em-dashes (`\u2014`) across `index.html`, `README.md`, `docs/UI.md`, and `src/**` (`npm run check:copy`).
- Blur discipline: `backdrop-filter` restricted exclusively to fixed/sticky navigation and mobile full-screen overlay.
- Fixed film-grain overlay pinned to viewport (`position: fixed; inset: 0; pointer-events: none`).
- Production audit: `npm audit --omit=dev --audit-level=high` exits 0.
- Merge discipline: genuine atomic commits per feature branch, merged via `gh pr merge --merge --delete-branch`.

---

## PR 1: Foundation, Atmospheric Blueprint, Haptic Primitives, and Phosphor Icons
- [ ] Commit approved redesign spec and implementation plan.
- [ ] Install `@phosphor-icons/react`, migrate all 8 components from `lucide-react` to `weight="light"`, and uninstall `lucide-react`.
- [ ] Update `Z_INDEX` in `src/types.ts`, add atmospheric & Double-Bezel tokens in `src/styles/tokens.css`, and add Double-Bezel, Pill CTA, masked grid, and fixed film-grain utilities in `src/styles/global.css`.
- [ ] TDD `tests/uiPrimitives.test.ts` and implement `DoubleBezel`, `SectionEyebrow`, `PillCta`, `AtmosphericBackdrop`, and `RevealOnScroll`; mount `<AtmosphericBackdrop />` in `src/App.tsx`.
- [ ] Verify tests, typecheck, lint, copy check, audit, build, and merge PR 1.

## PR 2: Floating Fluid Island Navbar, Centered Hero, and Unified Desktop Stage
- [ ] Refactor `src/components/Navbar.tsx` into a detached floating glass pill with mobile 2-line hamburger-to-X morph and staggered glass overlay menu (preserving exact theme switcher `aria-label` strings).
- [ ] Refactor `src/components/HeroSection.tsx` into a centered editorial header with `SectionEyebrow`, precision-tracked `H1`, and `PillExternalLink` button-in-button CTAs.
- [ ] Refactor `src/components/QuickCapturePlayground.tsx` into a unified `max-w-7xl` `DoubleBezel` Desktop Workspace Stage combining Spotlight Quick Capture, a right-side Quick-Preset & Telemetry Rail, and the 3-column Masonry Vault.
- [ ] Verify tests, typecheck, lint, copy check, build, and merge PR 2.

## PR 3: Cinema Remotion Stage, Asymmetric Bento, Sticky Privacy Ledger, and Download Deck
- [ ] Wrap `RemotionShowcaseSection` and `RemotionPlayerFrame` in `DoubleBezel` (`rounded-[2rem]`) with `py-24 md:py-32` rhythm, `SectionEyebrow`, and `rounded-full` transport/chapter controls.
- [ ] Upgrade `ScenarioShowcase` to 4 `DoubleBezel` bento cards with a Canonical URL Normalization Pipeline visual inside Live Duplicate Link Guard.
- [ ] Upgrade `PrivacyBackupSection` to a sticky left archive ledger + `2x2` `DoubleBezel` cards and `DownloadFooter` to a radial-lit `DoubleBezel` Command Deck.
- [ ] Verify tests, typecheck, lint, copy check, audit, build, and merge PR 3.

## PR 4: Retina Screenshots Refresh, Docs Sync, and Live Deployment Verification
- [ ] Build production `dist/`, update capture script for `RevealOnScroll` settlement and `data-double-bezel="shell"`, capture all 6 Retina `@2x` screenshots, and visually inspect every PNG.
- [ ] Copy verified screenshots to `docs/screenshots/`, update `docs/UI.md` and conversation UI artifact, and run full verification (`test`, `typecheck`, `lint`, `check:copy`, `audit`, `build`, `remotion compositions`).
- [ ] Merge PR 4 and confirm GitHub Actions CI, GitHub Pages, and Vercel Production (`https://klipstash.vercel.app/`) are live and healthy.
