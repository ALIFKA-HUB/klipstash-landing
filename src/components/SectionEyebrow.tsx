import { memo, type CSSProperties, type ReactElement } from 'react'

export interface SectionEyebrowProps {
  index?: string
  label: string
  align?: 'left' | 'center'
  className?: string
}

const PILL_STYLE: CSSProperties = {
  backgroundColor: 'var(--bg-surface)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-secondary)',
  boxShadow: 'var(--shadow-card)'
}

const INDEX_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent-soft)',
  color: 'var(--accent-text)'
}

const DOT_STYLE: CSSProperties = {
  backgroundColor: 'var(--accent)'
}

/** Microscopic pill-shaped eyebrow marker with optional architectural section index. */
export const SectionEyebrow = memo(function SectionEyebrow({
  index,
  label,
  align = 'left',
  className = ''
}: SectionEyebrowProps): ReactElement {
  const alignClass = align === 'center' ? 'justify-center' : 'justify-start'

  return (
    <div className={`flex items-center ${alignClass} ${className}`.trim()}>
      <div
        className="inline-flex items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5"
        style={PILL_STYLE}
      >
        {index ? (
          <span
            className="font-mono-meta inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase"
            style={INDEX_STYLE}
          >
            {index}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full"
            style={DOT_STYLE}
          />
        )}
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">{label}</span>
      </div>
    </div>
  )
})
