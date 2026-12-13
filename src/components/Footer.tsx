import { useState } from 'react'
import { Mail, Shield } from 'lucide-react'
import { RELEASE_CONFIG } from '../config/release'
import { BrandLogo } from './BrandLogo'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Games', href: '#games' },
  { label: 'Features', href: '#features' },
  { label: 'Download', href: '#download' },
  { label: 'FAQ', href: '#faq' },
]

export function Footer() {
  // Lazy initializer: computed once on mount, never during re-renders.
  const [year] = useState(() => new Date().getFullYear())

  return (
    <footer className="bg-[var(--paper-bg)] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & short description */}
          <div className="md:col-span-5">
            <a href="#home" className="group inline-block">
              <BrandLogo showSubtitle />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              Six timeless pen-and-paper games—Tic-Tac-Toe, SOS, Dots and Boxes, Hangman, Name
              Place Animal Thing, and Battleship—built into one offline-friendly Android app.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block text-[var(--ink-secondary)] transition-all hover:translate-x-1 hover:text-[var(--accent-pen)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              Contact &amp; Policy
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2 text-[var(--ink-secondary)]">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-pen)]" aria-hidden="true" />
                {RELEASE_CONFIG.contactEmail ? (
                  <a
                    href={`mailto:${RELEASE_CONFIG.contactEmail}`}
                    className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-pen)]"
                  >
                    {RELEASE_CONFIG.contactEmail}
                  </a>
                ) : (
                  <span className="text-[var(--ink-muted)]">
                    [Contact email placeholder — configure in release.ts]
                  </span>
                )}
              </li>

              <li className="flex items-center gap-2 text-[var(--ink-secondary)]">
                <Shield className="h-4 w-4 shrink-0 text-[var(--accent-green)]" aria-hidden="true" />
                <a
                  href="#privacy"
                  className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-pen)]"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-paper)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>&copy; {year} Old School. All rights reserved.</p>
          <p className="font-hand text-sm text-[var(--ink-secondary)]">
            Some games never get old.
          </p>
        </div>
      </div>
    </footer>
  )
}
