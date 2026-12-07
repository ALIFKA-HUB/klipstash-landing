import {
  memo,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode
} from 'react'

export interface RevealOnScrollProps {
  children: ReactNode
  delayMs?: number
  immediate?: boolean
  className?: string
}

function shouldRevealImmediately(immediate: boolean): boolean {
  if (immediate) return true
  if (typeof window === 'undefined') return true
  if (typeof IntersectionObserver === 'undefined') return true
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return true
  }
  return false
}

/**
 * GPU-safe trigger-once scroll choreography wrapper animating exclusively transform and opacity.
 * Resolves immediately on SSR, reduced-motion preferences, or above-the-fold immediate mode.
 */
export const RevealOnScroll = memo(function RevealOnScroll({
  children,
  delayMs = 0,
  immediate = false,
  className = ''
}: RevealOnScrollProps): ReactElement {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(() => shouldRevealImmediately(immediate))

  useEffect(() => {
    if (visible) return
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const style: CSSProperties | undefined =
    delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined

  return (
    <div
      ref={containerRef}
      className={`reveal-on-scroll ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  )
})
