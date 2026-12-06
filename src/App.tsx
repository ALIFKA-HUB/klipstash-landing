import { type CSSProperties, type ReactElement } from 'react'
import { useTheme } from './hooks/useTheme'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { QuickCapturePlayground } from './components/QuickCapturePlayground'
import { RemotionShowcaseSection } from './components/RemotionShowcaseSection'
import { ScenarioShowcase } from './components/ScenarioShowcase'
import { PrivacyBackupSection } from './components/PrivacyBackupSection'
import { DownloadFooter } from './components/DownloadFooter'

const SKIP_LINK_STYLE: CSSProperties = {
  backgroundColor: 'var(--btn-primary-bg)',
  color: 'var(--btn-primary-fg)'
}

/** Root KlipStash landing page composition with semantic landmarks and theme management. */
export function App(): ReactElement {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
        style={SKIP_LINK_STYLE}
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1">
        <HeroSection>
          <QuickCapturePlayground />
        </HeroSection>
        <RemotionShowcaseSection theme={theme} />
        <ScenarioShowcase />
        <PrivacyBackupSection />
      </main>

      <DownloadFooter />
    </div>
  )
}

export default App
