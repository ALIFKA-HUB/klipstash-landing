import { type CSSProperties, type ReactElement } from 'react'
import { useTheme } from './hooks/useTheme'
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { QuickCapturePlayground } from './components/QuickCapturePlayground'
import { RemotionShowcaseSection } from './components/RemotionShowcaseSection'
import { ScenarioShowcase } from './components/ScenarioShowcase'
import { PrivacyBackupSection } from './components/PrivacyBackupSection'
import { DownloadFooter } from './components/DownloadFooter'
import { Z_INDEX } from './types'

const SKIP_LINK_STYLE: CSSProperties = {
  backgroundColor: 'var(--btn-primary-bg)',
  color: 'var(--btn-primary-fg)',
  zIndex: Z_INDEX.toast
}

const CONTENT_LAYER_STYLE: CSSProperties = {
  zIndex: Z_INDEX.content
}

/** Root KlipStash landing page composition with atmospheric backdrop, landmarks, and theme sync. */
export function App(): ReactElement {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="relative isolate flex min-h-[100dvh] flex-col">
      <AtmosphericBackdrop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={SKIP_LINK_STYLE}
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="relative flex-1" style={CONTENT_LAYER_STYLE}>
        <HeroSection>
          <QuickCapturePlayground />
        </HeroSection>
        <RemotionShowcaseSection theme={theme} />
        <ScenarioShowcase />
        <PrivacyBackupSection />
      </main>

      <div className="relative" style={CONTENT_LAYER_STYLE}>
        <DownloadFooter />
      </div>
    </div>
  )
}

export default App
