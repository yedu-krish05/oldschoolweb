import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

export type Theme = 'light' | 'dark'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Games', href: '#games' },
  { label: 'Features', href: '#features' },
  { label: 'Download', href: '#download' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      setScrolled(window.scrollY > 8)
      let current = '#home'
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href)
        if (el && el.getBoundingClientRect().top <= 160) current = link.href
      }
      setActiveHref(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[var(--border-paper)] bg-[var(--paper-bg)]/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[var(--card-shadow)]' : ''
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group rounded-lg focus-visible:outline-none"
          aria-label="Old School home"
        >
          <BrandLogo />
        </a>

        {/* Desktop links with animated active underline */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[var(--paper-alt)] hover:text-[var(--ink-primary)] ${
                  isActive ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-3.5 bottom-1 left-3.5 h-[3px] origin-left rounded-full bg-[var(--accent-red)] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            )
          })}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light paper theme' : 'Switch to dark ink theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-paper)] bg-[var(--paper-surface)] text-[var(--ink-primary)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5 text-[var(--accent-amber)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-[var(--accent-pen)]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#download"
            className="btn-shine hidden rounded-xl bg-[var(--accent-pen)] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-pen-hover)] sm:inline-flex"
          >
            Get APK
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-paper)] bg-[var(--paper-surface)] text-[var(--ink-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--border-paper)] bg-[var(--paper-surface)] px-4 py-4 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl border-l-4 px-4 py-3 text-base font-medium transition-all hover:bg-[var(--paper-alt)] ${
                  activeHref === link.href
                    ? 'border-[var(--accent-red)] bg-[var(--paper-alt)] text-[var(--ink-primary)]'
                    : 'border-transparent text-[var(--ink-primary)]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Reading progress pencil line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[var(--accent-pen)] to-[var(--accent-red)] transition-[width] duration-150 ease-out"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
    </header>
  )
}
