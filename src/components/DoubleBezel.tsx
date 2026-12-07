import { memo, type CSSProperties, type ReactElement, type ReactNode } from 'react'

export interface DoubleBezelProps {
  as?: 'div' | 'article' | 'section'
  className?: string
  coreClassName?: string
  style?: CSSProperties
  coreStyle?: CSSProperties
  children: ReactNode
}

/**
 * Machined Double-Bezel (Doppelrand) enclosure pairing an outer hairline shell
 * with a mathematically concentric inner core and top specular highlight.
 */
export const DoubleBezel = memo(function DoubleBezel({
  as = 'div',
  className = '',
  coreClassName = '',
  style,
  coreStyle,
  children
}: DoubleBezelProps): ReactElement {
  const ShellTag = as
  return (
    <ShellTag
      data-double-bezel="shell"
      className={`double-bezel-shell ${className}`.trim()}
      style={style}
    >
      <div
        data-double-bezel="core"
        className={`double-bezel-core h-full w-full ${coreClassName}`.trim()}
        style={coreStyle}
      >
        {children}
      </div>
    </ShellTag>
  )
})
