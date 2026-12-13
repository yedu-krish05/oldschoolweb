import { useEffect, useState } from 'react'
import { DownloadSection } from './components/DownloadSection'
import { FaqSection } from './components/FaqSection'
import { FeaturesSection } from './components/FeaturesSection'
import { Footer } from './components/Footer'
import { GamesSection } from './components/GamesSection'
import { Hero } from './components/Hero'
import { MarqueeStrip } from './components/MarqueeStrip'
import { Navbar, type Theme } from './components/Navbar'
import { PrivacyPolicy } from './components/PrivacyPolicy'
import { ScreenshotsSection } from './components/ScreenshotsSection'

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark'
  }
  return 'light'
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  // Lightweight hash routing: `#privacy` shows the Privacy Policy page
  // instead of the landing page; every other hash is a landing section.
  const [showPrivacy, setShowPrivacy] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#privacy',
  )

  useEffect(() => {
    function onHashChange() {
      const hash = window.location.hash
      setShowPrivacy(hash === '#privacy')
      if (hash === '#privacy') {
        window.scrollTo(0, 0)
      } else if (hash.length > 1) {
        // The target section renders right after this state change, so
        // scroll on the next frame once it exists in the DOM.
        requestAnimationFrame(() => {
          document.querySelector(hash)?.scrollIntoView()
        })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('old-school-theme', theme)
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [theme])

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen bg-[var(--paper-bg)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-pen)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        {showPrivacy ? (
          <PrivacyPolicy />
        ) : (
          <>
            <Hero />
            <MarqueeStrip />
            <GamesSection />
            <FeaturesSection />
            <ScreenshotsSection />
            <DownloadSection />
            <FaqSection />
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
