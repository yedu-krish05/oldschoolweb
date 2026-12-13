import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS } from '../data/faq'
import { Reveal } from './Reveal'

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null)

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="border-b border-[var(--border-paper)] bg-[var(--paper-alt)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="font-hand text-base font-bold text-[var(--accent-red)]">
            Questions &amp; Answers
          </span>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[var(--ink-secondary)]">
            Straightforward answers about offline play, local &amp; LAN multiplayer, and installing
            the Android APK.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id
            const buttonId = `faq-btn-${item.id}`
            const panelId = `faq-panel-${item.id}`

            return (
              <Reveal key={item.id} delay={index * 60}>
              <div
                className={`overflow-hidden rounded-2xl border bg-[var(--paper-surface)] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
                  isOpen ? 'border-[var(--border-strong)] shadow-[var(--card-shadow)]' : 'border-[var(--border-paper)]'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[var(--ink-primary)] sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-lg font-bold">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--accent-pen)]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[var(--border-paper)] px-5 py-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:px-6">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
