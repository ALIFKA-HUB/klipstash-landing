# KlipStash Landing Page High-End Visual Redesign Spec

**Date:** 2026-12-07
**Target Repository:** `ALIFKA-HUB/klipstash-landing` (`https://klipstash.vercel.app/`)
**Aesthetic Standard:** High-End Visual Design (Studio Reading Atmospheric Blueprint)

## 1. Intent and Scope

Upgrade the KlipStash landing page from a flat solid canvas and stepped card widths into a cohesive agency-grade web presentation with architectural depth, machined Double-Bezel surfaces, and fluid GPU-safe motion while maintaining complete Dark (`#141416`) and Paper Light (`#F4F2EC`) parity with the embedded `1080p60` Remotion Player and Windows Desktop App.

### In Scope
- Three-layer Studio Reading Atmospheric Blueprint background (radial amber spotlight mesh, masked `48px` architectural grid with `max-w-7xl` structural guide rails and crosshair intersections, and fixed `opacity: 0.032` SVG film-grain texture).
- Full iconography migration from `lucide-react` to `@phosphor-icons/react` (`weight="light"`).
- Haptic UI primitives: `DoubleBezel` (`rounded-[2rem]` outer shell + concentric inner core), `SectionEyebrow` index pill badges, `PillCta` button-in-button trailing icon circles, and `RevealOnScroll` (`IntersectionObserver`, GPU-safe `transform` + `opacity`, `cubic-bezier(0.32, 0.72, 0, 1)`).
- Floating Fluid Island Pill Navbar with detached capsule styling and mobile two-line hamburger-to-X morph overlay with staggered reveals.
- Centered Editorial Hero paired with a Unified Double-Bezel Desktop Workspace Stage combining Spotlight Quick Capture, a structured Quick-Preset & Telemetry Rail, and the 3-column Masonry Vault without orphaned side voids.
- Lower section overhaul across Remotion `16:9` Cinema Stage, rebalanced Asymmetric Bento Scenarios (adding a Canonical URL Normalization Pipeline inside Live Duplicate Link Guard to eliminate dead vertical space), sticky Privacy Architectural Ledger, and radial-lit Download Command Deck.
- Retina `@2x` screenshot refresh (`docs/screenshots/landing-*.png`) and `docs/UI.md` synchronization.

### Non-Goals and Anti-Goals
- No changes to the Windows Desktop App repository (`ALIFKA-HUB/klipstash`).
- No aspect-ratio switcher tabs in the Remotion showcase (keep focus on `16:9` product film).
- No `backdrop-blur` on scrolling content containers or large content grids.
- No en-dash (`\u2013`) or em-dash (`\u2014`) characters anywhere in copy, markup, CSS, or comments (`npm run check:copy` must pass with 0 violations).

## 2. Approaches Considered

1. **Pure CSS Custom-Bezier + Native `IntersectionObserver` + Layered CSS/SVG Atmosphere (Selected):** Zero animation runtime bloat, deterministic `60fps` GPU-safe transforms, direct `prefers-reduced-motion` support, and zero GPU contention with `@remotion/player`.
2. **Framer Motion Runtime (Rejected):** Adds ~35-45 KB gzipped overhead for transitions achievable directly with CSS custom cubic-beziers and `IntersectionObserver`.
3. **WebGL / Canvas Shader Background (Rejected):** Risks GPU contention against the live `1080p60` Remotion Player on integrated laptop GPUs.

## 3. Performance, Accessibility, and Z-Index Guardrails

- **`Z_INDEX` Layers (`src/types.ts`):** `backdrop (0)`, `content (10)`, `stickyNav (30)`, `mobileMenu (35)`, `drawerBackdrop (40)`, `drawerPanel (45)`, `grainOverlay (48)`, `toast (50)`.
- **Reduced Motion:** `RevealOnScroll` renders immediately without transform delay when `(prefers-reduced-motion: reduce)` matches; Remotion autoplay remains paused by default under reduced motion.
- **Reduced Transparency:** Floating island navbar and mobile glass overlay fall back to solid `var(--bg-surface)` when `(prefers-reduced-transparency: reduce)` matches.
- **Mobile Breakpoints (`<768px`):** Every asymmetric grid collapses to `grid-cols-1` with `w-full` and `px-4`; full-viewport heights use `min-h-[100dvh]`.
- **Security Hygiene:** External links remain routed through `getSafeExternalUrl`; `npm audit --omit=dev --audit-level=high` must report 0 vulnerabilities.

## 4. Staged Delivery (4 Pull Requests via `--merge`)

1. **PR 1 (`feat/high-end-atmosphere-primitives`):** Spec & plan docs, Phosphor Light icon migration, atmospheric CSS tokens & classes, and TDD haptic primitives (`AtmosphericBackdrop`, `DoubleBezel`, `SectionEyebrow`, `PillCta`, `RevealOnScroll`).
2. **PR 2 (`feat/floating-nav-unified-stage`):** Floating Fluid Island Navbar + mobile morph menu, Centered Editorial Hero, and Unified Double-Bezel Desktop Stage for `QuickCapturePlayground`.
3. **PR 3 (`feat/double-bezel-lower-sections`):** Double-Bezel `16:9` Remotion Cinema Stage, Asymmetric Bento Scenarios with URL Canonicalizer visual, Sticky Privacy Ledger, and Download Command Deck.
4. **PR 4 (`docs/high-end-ui-screenshots`):** Re-captured 6 Retina `@2x` screenshots, updated `docs/UI.md`, full verification suite, and live Vercel Production + GitHub Pages verification.
