import { memo, type CSSProperties, type ReactElement } from 'react'
import { AlertTriangle, ArrowRight, ArrowUpRight, Check, Copy, Pin } from 'lucide-react'
import { DEMO_LAYOUT_WIREFRAME_URI, SCENARIO_SHOWCASE_LINKS } from '../data/demoNotes'
import { getSafeImageSrc } from '../utils/parsers'
import { SmartLinkCard } from './SmartLinkCard'
import { SourceBadge } from './SourceBadge'

const TEXT_PRIMARY_STYLE: CSSProperties = { color: 'var(--text-primary)' }
const TEXT_SECONDARY_STYLE: CSSProperties = { color: 'var(--text-secondary)' }
const TEXT_MUTED_STYLE: CSSProperties = { color: 'var(--text-muted)' }
const ACCENT_TEXT_STYLE: CSSProperties = { color: 'var(--accent-text)' }

const QUOTE_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-surface)',
  borderColor: 'var(--accent)',
  color: 'var(--text-secondary)'
}

const DUPLICATE_TILE_STYLE: CSSProperties = {
  backgroundImage: 'linear-gradient(155deg, var(--accent-soft) 0%, var(--bg-surface) 56%)',
  borderLeftWidth: '3px',
  borderLeftColor: 'var(--accent)'
}

const DUPLICATE_BANNER_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-surface)',
  borderColor: 'var(--accent)'
}

const OPEN_EXISTING_CHIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-subtle)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-strong)'
}

const PREVIEW_IMAGE_BORDER_STYLE: CSSProperties = {
  borderColor: 'var(--border-subtle)'
}

const SAFE_LAYOUT_PREVIEW_SRC = getSafeImageSrc(DEMO_LAYOUT_WIREFRAME_URI)

/** Asymmetric 7/5 + 5/7 bento showcase highlighting four core KlipStash research scenarios. */
export const ScenarioShowcase = memo(function ScenarioShowcase(): ReactElement {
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
          style={TEXT_PRIMARY_STYLE}
        >
          Built for messy research links
        </h2>
        <p className="mt-3 text-base leading-relaxed" style={TEXT_SECONDARY_STYLE}>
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
            <h3 className="mt-4 text-xl font-semibold tracking-tight" style={TEXT_PRIMARY_STYLE}>
              GitHub Repository Smart Cards
            </h3>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed" style={TEXT_SECONDARY_STYLE}>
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
            <h3 className="mt-4 text-xl font-semibold tracking-tight" style={TEXT_PRIMARY_STYLE}>
              Threads and X Login-Wall Fallback
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={TEXT_SECONDARY_STYLE}>
              Extracts the author @handle and platform offline. When a social site blocks scraping,
              your pasted quote pairs cleanly with a working social link card.
            </p>
          </div>
          <div className="space-y-2.5">
            <blockquote
              className="rounded-xl border-l-2 px-3.5 py-2.5 text-xs leading-relaxed"
              style={QUOTE_STYLE}
            >
              &ldquo;Dark UI fails when cards jump straight from pure black to pure white. Step
              luminance gently and keep borders quiet.&rdquo;
            </blockquote>
            <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.threadsFallback} interactive={false} />
          </div>
        </article>

        <article
          className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-5"
          style={DUPLICATE_TILE_STYLE}
        >
          <div>
            <span className="kbd-cap">Canonical URL Check</span>
            <h3 className="mt-4 text-xl font-semibold tracking-tight" style={TEXT_PRIMARY_STYLE}>
              Live Duplicate Link Guard
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={TEXT_SECONDARY_STYLE}>
              Strips tracking queries, trailing slashes, and www prefixes while you type. Jump
              straight to the original note in the detail drawer or save a fresh entry anyway.
            </p>
          </div>

          <div className="rounded-xl border p-4" style={DUPLICATE_BANNER_STYLE}>
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                size={16}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={ACCENT_TEXT_STYLE}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold" style={TEXT_PRIMARY_STYLE}>
                  Already saved 2 days ago
                </p>
                <p
                  className="font-mono-meta mt-0.5 truncate text-[11px]"
                  style={TEXT_SECONDARY_STYLE}
                >
                  github.com/vercel/ai
                </p>
              </div>
              <span
                className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold"
                style={OPEN_EXISTING_CHIP_STYLE}
              >
                Open Existing
                <ArrowUpRight size={11} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>
          </div>
        </article>

        <article className="surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="kbd-cap">Inbox Triage</span>
              <span className="kbd-cap">480px Drawer</span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight" style={TEXT_PRIMARY_STYLE}>
              Inbox Triage, Smart Clamp, and Side Drawer
            </h3>
            <p className="mt-2 max-w-[58ch] text-sm leading-relaxed" style={TEXT_SECONDARY_STYLE}>
              Long clips clamp to one hero image, compact body lines, and file chips so the masonry
              grid stays calm. Click any card to inspect everything in the 480px slide-over drawer
              while marking items Done or copying URLs in one click.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
            {SAFE_LAYOUT_PREVIEW_SRC ? (
              <img
                src={SAFE_LAYOUT_PREVIEW_SRC}
                alt="KlipStash masonry vault transitioning to two columns beside a 480px slide-over detail drawer"
                width={960}
                height={540}
                loading="lazy"
                className="h-auto w-full rounded-xl border sm:col-span-7"
                style={PREVIEW_IMAGE_BORDER_STYLE}
              />
            ) : null}

            <div className="flex flex-col gap-2 sm:col-span-5">
              <div className="surface-subtle flex items-center justify-between rounded-lg px-3 py-2 text-xs">
                <span className="flex items-center gap-2 font-medium" style={TEXT_PRIMARY_STYLE}>
                  <Check
                    size={14}
                    strokeWidth={1.75}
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
                  <ArrowRight size={11} strokeWidth={1.75} aria-hidden="true" />
                  <span>Done</span>
                </span>
              </div>
              <div className="surface-subtle flex items-center justify-between rounded-lg px-3 py-2 text-xs">
                <span className="flex items-center gap-2 font-medium" style={TEXT_PRIMARY_STYLE}>
                  <Copy
                    size={14}
                    strokeWidth={1.75}
                    style={TEXT_SECONDARY_STYLE}
                    aria-hidden="true"
                  />
                  1-Click Copy
                </span>
                <span className="font-mono-meta text-[11px]" style={TEXT_MUTED_STYLE}>
                  URL or body
                </span>
              </div>
              <div className="surface-subtle flex items-center justify-between rounded-lg px-3 py-2 text-xs">
                <span className="flex items-center gap-2 font-medium" style={TEXT_PRIMARY_STYLE}>
                  <Pin
                    size={14}
                    strokeWidth={1.75}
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
        </article>
      </div>
    </section>
  )
})
