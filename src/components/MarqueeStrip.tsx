const MARQUEE_GAMES = [
  'Tic-Tac-Toe',
  'SOS',
  'Dots and Boxes',
  'Hangman',
  'Name, Place, Animal, Thing',
  'Battleship',
]

/**
 * Decorative scrolling strip of the six game names, styled like a strip of
 * dark ink tape between the hero and the Games section. Pauses on hover and
 * is fully duplicated (aria-hidden) so the loop is seamless.
 */
export function MarqueeStrip() {
  const items = [...MARQUEE_GAMES, ...MARQUEE_GAMES]
  return (
    <div
      aria-hidden="true"
      className="marquee-hover overflow-hidden border-b border-[var(--border-paper)] bg-[var(--ink-primary)] py-3 text-[var(--paper-bg)]"
    >
      <div className="animate-os-marquee flex w-max items-center">
        {items.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="font-hand flex items-center gap-8 pr-8 text-base font-bold whitespace-nowrap sm:text-lg"
          >
            <span>{name}</span>
            <span className="text-[var(--accent-red)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
