import { Award, BarChart3, BookOpen, Users, Wifi, WifiOff } from 'lucide-react'
import { FEATURES, type FeatureItem } from '../data/features'
import { Reveal } from './Reveal'

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[var(--accent-pen)]'
  switch (name) {
    case 'book':
      return <BookOpen className={iconClass} aria-hidden="true" />
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />
    case 'wifi':
      return <Wifi className={iconClass} aria-hidden="true" />
    case 'plane-off':
      return <WifiOff className={iconClass} aria-hidden="true" />
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />
    case 'bar-chart':
      return <BarChart3 className={iconClass} aria-hidden="true" />
  }
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-b border-[var(--border-paper)] bg-[var(--paper-alt)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-hand text-base font-bold text-[var(--accent-pen)]">
              Built for real play
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Everything you need for a quick match anywhere
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            Designed to feel as immediate as tearing out a sheet of notebook paper—with profiles,
            scores, and local multiplayer built right in.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.id} delay={index * 90} className="h-full">
            <div
              className="card-shine group relative h-full rounded-2xl border border-[var(--border-paper)] bg-[var(--paper-surface)] p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--paper-shadow)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="group-hover-wiggle flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-paper)] bg-[var(--paper-alt)] transition-colors group-hover:border-[var(--accent-pen)]/40">
                  <FeatureIcon name={feature.iconName} />
                </div>
                <span className="font-hand rounded-md bg-[var(--paper-alt)] px-2.5 py-0.5 text-xs font-bold text-[var(--ink-muted)]">
                  {feature.marginNote}
                </span>
              </div>

              <h3 className="font-display mt-5 text-lg font-bold text-[var(--ink-primary)]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {feature.description}
              </p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
