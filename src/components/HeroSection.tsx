import type { ReactNode } from 'react'

export function HeroSection({ children }: { children: ReactNode }) {
  return (
    <section id="top" className="layout">
      <div className="hero-intro">
        <h1>One shortcut to capture it all.</h1>
        <p>Save links, quotes, and screenshots without leaving your flow.</p>
        <div className="shortcut">
          <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Space</kbd>
          <span>opens Quick Capture on Windows</span>
        </div>
      </div>
      <div id="playground" className="mx-auto max-w-[960px]">{children}</div>
    </section>
  )
}
