import { memo, type CSSProperties, type ReactElement } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  PushPin,
  Warning
} from '@phosphor-icons/react'
import { DEMO_LAYOUT_WIREFRAME_URI, SCENARIO_SHOWCASE_LINKS } from '../data/demoNotes'
import { getSafeImageSrc } from '../utils/parsers'
import { DoubleBezel } from './DoubleBezel'
import { RevealOnScroll } from './RevealOnScroll'
import { SectionEyebrow } from './SectionEyebrow'
import { SmartLinkCard } from './SmartLinkCard'
import { SourceBadge } from './SourceBadge'

const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }
const BORDER_SUBTLE_STYLE: CSSProperties = { borderColor: 'var(--border-subtle)' }

const RECESSED_TRAY_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-canvas)',
  borderColor: 'var(--border-subtle)'
}

const QUOTE_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-canvas)',
  borderColor: 'var(--accent)',
  color: 'var(--text-secondary)'
}

const DUPLICATE_CORE_STYLE: CSSProperties = {
  backgroundImage: 'radial-gradient(ellipse 90% 65% at 0% 0%, var(--accent-soft) 0%, transparent 66%)'
}

const DUPLICATE_BANNER_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  borderColor: 'var(--accent)'
}

const OPEN_EXISTING_CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-surface)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-strong)'
}

const CANONICAL_BADGE_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}

const PREVIEW_IMAGE_BORDER_STYLE: CSSProperties = {
  borderColor: 'var(--border-subtle)'
}

const SAFE_LAYOUT_PREVIEW_SRC = getSafeImageSrc(DEMO_LAYOUT_WIREFRAME_URI)

/** Spacious asymmetric 7/5 + 5/7 Double-Bezel bento showcase for four core KlipStash scenarios. */
export const ScenarioShowcase = memo(function ScenarioShowcase(): ReactElement {
  return (
    <section
      id="scenarios"
      aria-labelledby="scenarios-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-28 sm:px-6 sm:py-36 md:py-44 lg:px-8"
    >
      <RevealOnScroll>
        <div className="max-w-[58ch]">
          <SectionEyebrow index="03" label="Field research scenarios" />
          <h2
            id="scenarios-heading"
            className="mt-5 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
            style={TEXT_PRIMARY_STYLE}
          >
            Built for messy research links
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-[17px]" style={TEXT_SECONDARY_STYLE}>
            Every capture resolves locally first, handles social login walls cleanly, and keeps your
            visual vault scannable.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
        <RevealOnScroll className="h-full lg:col-span-7">
          <DoubleBezel
            as="article"
            className="h-full"
            coreClassName="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:p-10"
          >
            <div>
              <SourceBadge source="GitHub" />
              <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-[22px]" style={TEXT_PRIMARY_STYLE}>
                GitHub Repository Smart Cards
              </h3>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed sm:text-[15px]" style={TEXT_SECONDARY_STYLE}>
                Paste any repository URL for an instant local card. Background enrichment pulls
                stars, description, and language with automatic Open Graph fallback.
              </p>
            </div>
            <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.github} interactive={false} />
          </DoubleBezel>
        </RevealOnScroll>

        <RevealOnScroll delayMs={80} className="h-full lg:col-span-5">
          <DoubleBezel
            as="article"
            className="h-full"
            coreClassName="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:p-10"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <SourceBadge source="Threads" />
                <SourceBadge source="X" />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-[22px]" style={TEXT_PRIMARY_STYLE}>
                Threads and X Login-Wall Fallback
              </h3>
              <p className="mt-3 text-sm leading-relaxed sm:text-[15px]" style={TEXT_SECONDARY_STYLE}>
                Extracts the author @handle offline so pasted quotes pair cleanly with a resilient
                social link card even when crawlers are blocked.
              </p>
            </div>
            <div className="space-y-3">
              <blockquote
                className="rounded-xl border-l-2 px-4 py-3 text-xs leading-relaxed"
                style={QUOTE_STYLE}
              >
                &ldquo;Dark UI fails when cards jump straight from pure black to pure white. Step
                luminance gently and keep borders quiet.&rdquo;
              </blockquote>
              <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.threadsFallback} interactive={false} />
            </div>
          </DoubleBezel>
        </RevealOnScroll>

        <RevealOnScroll delayMs={120} className="h-full lg:col-span-5">
          <DoubleBezel
            as="article"
            className="h-full"
            coreClassName="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:p-10"
            coreStyle={DUPLICATE_CORE_STYLE}
          >
            <div>
              <span className="kbd-cap">Canonical URL Check</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-[22px]" style={TEXT_PRIMARY_STYLE}>
                Live Duplicate Link Guard
              </h3>
              <p className="mt-3 text-sm leading-relaxed sm:text-[15px]" style={TEXT_SECONDARY_STYLE}>
                Strips tracking queries, trailing slashes, and www prefixes while you type so you
                can jump straight to the original note.
              </p>
            </div>

            {/* Clean Canonical URL Normalization Pipeline */}
            <div className="space-y-3.5">
              <div className="space-y-3 rounded-2xl border p-5" style={RECESSED_TRAY_STYLE}>
                <div>
                  <span
                    className="font-mono-meta block text-[10px] font-semibold tracking-[0.14em] uppercase"
                    style={TEXT_MUTED_STYLE}
                  >
                    Raw Clipboard
                  </span>
                  <p className="font-mono-meta mt-1.5 break-all text-xs leading-relaxed">
                    <span style={TEXT_MUTED_STYLE}>https://</span>
                    <span className="line-through opacity-55" style={TEXT_MUTED_STYLE}>
                      www.
                    </span>
                    <span style={TEXT_PRIMARY_STYLE}>github.com/vercel/ai</span>
                    <span className="line-through opacity-55" style={TEXT_MUTED_STYLE}>
                      /?utm_source=threads&amp;ref=feed
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2 border-y py-2.5" style={BORDER_SUBTLE_STYLE}>
                  <span
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={CANONICAL_BADGE_STYLE}
                    aria-hidden="true"
                  >
                    <ArrowDown size={11} weight="light" />
                  </span>
                  <span className="font-mono-meta text-[11px]" style={ACCENT_TEXT_STYLE}>
                    Stripped: www · trailing / · 2 tracking params
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span
                      className="font-mono-meta block text-[10px] tracking-[0.14em] uppercase"
                      style={TEXT_MUTED_STYLE}
                    >
                      Canonical Key
                    </span>
                    <span className="font-mono-meta mt-0.5 block text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
                      github.com/vercel/ai
                    </span>
                  </div>
                  <span
                    className="font-mono-meta rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold"
                    style={CANONICAL_BADGE_STYLE}
                  >
                    Matched
                  </span>
                </div>
              </div>

              <div className="rounded-xl border px-4 py-3.5" style={DUPLICATE_BANNER_STYLE}>
                <div className="flex items-center gap-3">
                  <Warning
                    size={16}
                    weight="light"
                    className="shrink-0"
                    style={ACCENT_TEXT_STYLE}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
                      Already saved 2 days ago
                    </p>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={OPEN_EXISTING_CHIP_STYLE}
                  >
                    Open Existing
                    <ArrowUpRight size={11} weight="light" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </DoubleBezel>
        </RevealOnScroll>

        <RevealOnScroll delayMs={160} className="h-full lg:col-span-7">
          <DoubleBezel
            as="article"
            className="h-full"
            coreClassName="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:p-10"
          >
            <div>
              <span className="kbd-cap">480px Detail Drawer</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-[22px]" style={TEXT_PRIMARY_STYLE}>
                Inbox Triage, Smart Clamp, and Side Drawer
              </h3>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed sm:text-[15px]" style={TEXT_SECONDARY_STYLE}>
                Long clips clamp cleanly so the masonry grid stays calm. Inspect full notes in the
                480px drawer while marking items Done or copying URLs in one click.
              </p>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              {SAFE_LAYOUT_PREVIEW_SRC ? (
                <img
                  src={SAFE_LAYOUT_PREVIEW_SRC}
                  alt="KlipStash masonry vault transitioning to two columns beside a 480px slide-over detail drawer"
                  width={960}
                  height={540}
                  loading="lazy"
                  className="h-auto w-full rounded-2xl border sm:col-span-7"
                  style={PREVIEW_IMAGE_BORDER_STYLE}
                />
              ) : null}

              <div className="flex flex-col gap-3 sm:col-span-5">
                <div
                  className="flex items-center justify-between rounded-xl border px-4 py-3 text-xs"
                  style={RECESSED_TRAY_STYLE}
                >
                  <span className="flex items-center gap-2 font-medium" style={TEXT_PRIMARY_STYLE}>
                    <Check
                      size={14}
                      weight="light"
                      style={ACCENT_TEXT_STYLE}
                      aria-hidden="true"
                    />
                    Mark Done
                  </span>
                  <span
                    className="font-mono-meta inline-flex items-center gap-1 text-[11px]"
                    style={TEXT_MUTED_STYLE}
                  >
                    <span>Inbox</span>
                    <ArrowRight size={11} weight="light" aria-hidden="true" />
                    <span>Done</span>
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded-xl border px-4 py-3 text-xs"
                  style={RECESSED_TRAY_STYLE}
                >
                  <span className="flex items-center gap-2 font-medium" style={TEXT_PRIMARY_STYLE}>
                    <Copy
                      size={14}
                      weight="light"
                      style={TEXT_SECONDARY_STYLE}
                      aria-hidden="true"
                    />
                    1-Click Copy
                  </span>
                  <span className="font-mono-meta text-[11px]" style={TEXT_MUTED_STYLE}>
                    URL or body
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded-xl border px-4 py-3 text-xs"
                  style={RECESSED_TRAY_STYLE}
                >
                  <span className="flex items-center gap-2 font-medium" style={TEXT_PRIMARY_STYLE}>
                    <PushPin
                      size={14}
                      weight="light"
                      style={TEXT_SECONDARY_STYLE}
                      aria-hidden="true"
                    />
                    Pin to Top
                  </span>
                  <span className="font-mono-meta text-[11px]" style={TEXT_MUTED_STYLE}>
                    Always first
                  </span>
                </div>
              </div>
            </div>
          </DoubleBezel>
        </RevealOnScroll>
      </div>
    </section>
  )
})
