import { GAMES, type PaperPattern } from '../data/games'
import { GameIllustration } from './GameIllustrations'
import { Reveal } from './Reveal'

const PAPER_CLASS: Record<PaperPattern, string> = {
  ruled: 'bg-ruled-paper',
  graph: 'bg-graph-paper',
  dotted: 'bg-dotted-paper',
}

export function GamesSection() {
  return (
    <section id="games" className="border-b border-[var(--border-paper)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="font-hand text-base font-bold text-[var(--accent-red)]">
            The Six Classics
          </span>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Every notebook favorite, neatly bound together
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            No cluttered menus or noisy gimmicks—just six iconic pen-and-paper games crafted with
            clear rules, responsive touch controls, and unmistakable paper character.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game, index) => (
            <Reveal key={game.id} delay={index * 90} className="h-full">
            <article
              className={`card-shine group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-paper)] bg-[var(--paper-surface)] p-5 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:border-[var(--border-strong)] hover:shadow-[var(--paper-shadow)] ${game.tiltClass}`}
            >
              <div>
                {/* Top card header with notebook index number & player badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-semibold text-[var(--ink-muted)]">
                    0{index + 1}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${game.badgeBgClass}`}
                  >
                    {game.players}
                  </span>
                </div>

                {/* Tactile paper board preview */}
                <div
                  className={`mt-3.5 overflow-hidden rounded-xl border border-[var(--border-paper)] p-3 transition-colors ${PAPER_CLASS[game.paperPattern]}`}
                >
                  <GameIllustration
                    gameId={game.id}
                    className="mx-auto h-32 w-full max-w-[260px] text-[var(--ink-primary)] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Title & description */}
                <h3 className="font-display mt-4 text-xl font-bold text-[var(--ink-primary)]">
                  {game.name}
                </h3>
                <p className={`font-hand mt-0.5 text-sm font-bold ${game.inkColorClass}`}>
                  {game.tagline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {game.description}
                </p>
              </div>

              {/* Mode tags */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-paper)] pt-3.5">
                {game.modes.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-md bg-[var(--paper-alt)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
