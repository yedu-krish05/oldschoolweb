import { ImagePlus, Smartphone } from 'lucide-react'
import { SCREENSHOT_SLOTS, type ScreenshotSlot } from '../config/release'
import { Reveal } from './Reveal'

interface ScreenshotsSectionProps {
  slots?: ScreenshotSlot[]
}

export function ScreenshotsSection({ slots = SCREENSHOT_SLOTS }: ScreenshotsSectionProps) {
  return (
    <section
      id="screenshots"
      className="bg-graph-paper border-b border-[var(--border-paper)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-hand text-base font-bold text-[var(--accent-red)]">
              App Preview
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Designed for Android in light paper &amp; dark ink
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            Clean mobile frames reserved for official Old School captures. Real screenshots from
            the Android app will replace these placeholders in an upcoming release — nothing here
            is a mock screenshot.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {slots.map((slot, index) => (
            <figure
              key={slot.id}
              className="animate-os-float flex flex-col items-center text-center"
              style={{ animationDelay: `${index * 0.7}s` }}
            >
              {/* Realistic Android phone frame */}
              <div className="relative w-full max-w-[240px] rounded-[2rem] border-[3px] border-[var(--ink-primary)] bg-[var(--ink-primary)] p-2 shadow-[var(--paper-shadow)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-1deg]">
                {/* Speaker / front camera bezel */}
                <div className="mx-auto mb-1.5 flex h-3 w-16 items-center justify-center rounded-full bg-black/35">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                </div>

                {/* 9:18 screen viewport */}
                <div className="relative aspect-[9/17] overflow-hidden rounded-[1.4rem] bg-[var(--paper-surface)]">
                  {slot.imageSrc ? (
                    <img
                      src={slot.imageSrc}
                      alt={`${slot.title} — Old School Android screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="bg-ruled-paper flex h-full w-full flex-col justify-between p-4 text-left">
                      {/* Placeholder top status bar */}
                      <div className="flex items-center justify-between border-b border-[var(--border-paper)] pb-2">
                        <span className="font-mono-code text-[10px] font-semibold text-[var(--ink-muted)]">
                          SLOT 0{index + 1}
                        </span>
                        <span className="rounded bg-[var(--paper-alt)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-secondary)]">
                          Placeholder
                        </span>
                      </div>

                      {/* Center placeholder wireframe */}
                      <div className="my-auto flex flex-col items-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--paper-bg)]/90 px-3 py-6 text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--paper-alt)] text-[var(--accent-pen)]">
                          <ImagePlus className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="font-display mt-3 text-sm font-bold text-[var(--ink-primary)]">
                          {slot.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)]">
                          Screenshot pending real app capture
                        </p>
                        <span className="font-mono-code mt-3 rounded bg-[var(--paper-surface)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]">
                          {slot.recommendedSize}
                        </span>
                      </div>

                      {/* Placeholder bottom navigation bar */}
                      <div className="flex items-center justify-between border-t border-[var(--border-paper)] pt-2 text-[10px] text-[var(--ink-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <Smartphone className="h-3 w-3" aria-hidden="true" />
                          Android UI
                        </span>
                        <span className="font-hand text-xs text-[var(--accent-pen)]">
                          Old School
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <figcaption className="mt-4 max-w-[240px]">
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {slot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {slot.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
