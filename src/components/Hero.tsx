import { useRef, useState, type MouseEvent } from 'react'
import { ArrowDownToLine, Compass, RotateCcw, Smartphone, Users, WifiOff } from 'lucide-react'

type CellValue = 'X' | 'O' | null

const INITIAL_SKETCH: CellValue[] = ['X', 'O', null, null, 'X', null, 'O', null, null]

function getWinningLine(board: CellValue[]): number[] | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]
  for (const line of lines) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line
    }
  }
  return null
}

export function Hero() {
  const [board, setBoard] = useState<CellValue[]>(INITIAL_SKETCH)
  const [nextTurn, setNextTurn] = useState<'X' | 'O'>('X')
  const sheetRef = useRef<HTMLDivElement>(null)

  const winningLine = getWinningLine(board)
  const winner = winningLine ? board[winningLine[0]] : null
  const isFull = board.every((cell) => cell !== null)

  function handleCellClick(index: number) {
    if (board[index] || winner) return
    const updated = [...board]
    updated[index] = nextTurn
    setBoard(updated)
    setNextTurn(nextTurn === 'X' ? 'O' : 'X')
  }

  function resetSketch() {
    setBoard(Array(9).fill(null))
    setNextTurn('X')
  }

  // Gentle 3D tilt on the notebook sheet while hovering with a fine pointer.
  function handleSheetMove(event: MouseEvent<HTMLDivElement>) {
    const sheet = sheetRef.current
    if (!sheet || !window.matchMedia('(hover: hover)').matches) return
    const rect = sheet.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    sheet.style.transform = `perspective(950px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg)`
  }

  function resetSheetTilt() {
    if (sheetRef.current) sheetRef.current.style.transform = ''
  }

  return (
    <section
      id="home"
      className="bg-graph-paper relative overflow-hidden border-b border-[var(--border-paper)]"
    >
      {/* Floating margin doodles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="animate-os-spin-slow absolute top-24 right-[6%] hidden h-9 w-9 text-[var(--accent-amber)] lg:block"
      >
        <path
          d="M20 3 L24 16 L37 20 L24 24 L20 37 L16 24 L3 20 L16 16 Z"
          fill="currentColor"
          fillOpacity="0.75"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 24"
        fill="none"
        className="animate-os-float absolute bottom-10 left-[3%] hidden h-5 w-32 text-[var(--accent-pen)] lg:block"
      >
        <path
          d="M3 16 C18 6, 32 22, 47 12 S76 4, 90 14 S112 18, 117 10"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        className="animate-os-float absolute top-[58%] right-[2%] hidden h-10 w-10 text-[var(--accent-red)] xl:block"
        style={{ animationDelay: '1.2s' }}
      >
        <circle cx="20" cy="20" r="12" stroke="currentColor" strokeOpacity="0.65" strokeWidth="3" />
        <circle cx="20" cy="20" r="3" fill="currentColor" fillOpacity="0.65" />
      </svg>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left column: Copy & Actions */}
        <div className="lg:col-span-6">
          <div className="animate-os-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--paper-surface)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--ink-secondary)] shadow-xs">
            <Smartphone className="h-3.5 w-3.5 text-[var(--accent-pen)]" aria-hidden="true" />
            <span>Android Pen-and-Paper Collection</span>
          </div>

          <h1
            className="animate-os-fade-up font-display text-4xl leading-[1.08] font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem]"
            style={{ animationDelay: '90ms' }}
          >
            Some games{' '}
            <span className="relative inline-block whitespace-nowrap">
              never get old.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full"
              >
                <path
                  d="M3 9C60 3 160 3 217 8"
                  fill="none"
                  stroke="var(--accent-red)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="animate-os-draw"
                />
              </svg>
            </span>
          </h1>

          <p
            className="animate-os-fade-up mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Six timeless pen-and-paper games. One place. Play with friends, challenge yourself,
            and bring back the fun.
          </p>

          <div
            className="animate-os-fade-up mt-8 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '270ms' }}
          >
            <a
              href="#download"
              className="btn-shine inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-pen)] px-6 py-3.5 text-base font-semibold text-white shadow-[0_6px_18px_-4px_rgba(35,83,159,0.42)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-pen-hover)]"
            >
              <ArrowDownToLine className="h-4.5 w-4.5" aria-hidden="true" />
              <span>Download Old School</span>
            </a>

            <a
              href="#games"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--paper-surface)] px-5 py-3.5 text-base font-semibold text-[var(--ink-primary)] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[var(--paper-alt)]"
            >
              <Compass className="h-4.5 w-4.5 text-[var(--accent-red)]" aria-hidden="true" />
              <span>Explore Games</span>
            </a>
          </div>

          {/* Quick highlight strip */}
          <dl
            className="animate-os-fade-up mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-paper)] pt-6"
            style={{ animationDelay: '360ms' }}
          >
            <div>
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Games</dt>
              <dd className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                6 Classics
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Multiplayer</span>
              </dt>
              <dd className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                Local &amp; LAN
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Connectivity</span>
              </dt>
              <dd className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                Offline Ready
              </dd>
            </div>
          </dl>
        </div>

        {/* Right column: Interactive Notebook Spread Composition */}
        <div className="animate-os-fade-up relative lg:col-span-6" style={{ animationDelay: '200ms' }}>
          {/* Decorative offset backing page */}
          <div
            aria-hidden="true"
            className="absolute -top-3 right-2 bottom-3 left-5 hidden rotate-[2deg] rounded-2xl border border-[var(--border-paper)] bg-[var(--paper-alt)] sm:block"
          />

          <div
            ref={sheetRef}
            onMouseMove={handleSheetMove}
            onMouseLeave={resetSheetTilt}
            className="notebook-sheet bg-ruled-paper notebook-margin-line relative rounded-2xl p-5 pl-14 transition-transform duration-200 ease-out will-change-transform sm:p-7 sm:pl-16"
          >
            {/* Three-hole punch accents along the left margin */}
            <div
              aria-hidden="true"
              className="absolute top-8 bottom-8 left-4 flex flex-col justify-between"
            >
              <span className="punch-hole" />
              <span className="punch-hole" />
              <span className="punch-hole" />
            </div>

            {/* Notebook page header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-paper)] pb-3">
              <div>
                <span className="font-hand text-sm font-bold text-[var(--accent-red)]">
                  Page 01 — Back-row notebook
                </span>
                <p className="text-xs text-[var(--ink-muted)]">
                  Tap a square below to sketch a move
                </p>
              </div>

              <button
                type="button"
                onClick={resetSketch}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-paper)] bg-[var(--paper-bg)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Clear sketch</span>
              </button>
            </div>

            {/* Centerpiece Grid + Side Margin Doodles */}
            <div className="mt-5 grid gap-5 sm:grid-cols-12 sm:items-center">
              {/* Interactive Tic-Tac-Toe Notebook Sketch */}
              <div className="sm:col-span-7">
                <div className="rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)]/85 p-4">
                  <div className="mb-2.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink-primary)]">Tic-Tac-Toe</span>
                    <span
                      aria-live="polite"
                      className="font-hand text-sm font-bold text-[var(--accent-pen)]"
                    >
                      {winner
                        ? `${winner} wins!`
                        : isFull
                          ? 'Draw!'
                          : `Turn: ${nextTurn}`}
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-3 gap-1.5 rounded-lg bg-[var(--border-paper)] p-1.5"
                    role="group"
                    aria-label="Interactive Tic-Tac-Toe notebook sketch"
                  >
                    {board.map((cell, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={cell !== null || winner !== null}
                        onClick={() => handleCellClick(idx)}
                        aria-label={`Square ${idx + 1}: ${cell ?? 'empty'}`}
                        className={`flex aspect-square items-center justify-center rounded-md bg-[var(--paper-surface)] font-hand text-2xl font-bold transition-all hover:bg-[var(--paper-alt)] disabled:cursor-default ${
                          winningLine?.includes(idx)
                            ? 'shadow-[inset_0_0_0_2px_var(--accent-red)]'
                            : ''
                        }`}
                      >
                        {cell === 'X' && (
                          <span key="x" className="animate-os-pop text-[var(--accent-red)]">
                            ✕
                          </span>
                        )}
                        {cell === 'O' && (
                          <span key="o" className="animate-os-pop text-[var(--accent-pen)]">
                            ◯
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Margin mini sketches: SOS + Dots & Boxes + Battleship */}
              <div className="flex flex-col gap-3 sm:col-span-5">
                <div className="rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)]/85 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">SOS</span>
                    <span className="font-mono-code text-[11px] text-[var(--accent-pen)]">
                      S-O-S
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1 text-center font-display text-sm font-bold">
                    <span className="rounded bg-[var(--paper-surface)] py-1 text-[var(--accent-pen)]">
                      S
                    </span>
                    <span className="rounded bg-[var(--paper-surface)] py-1 text-[var(--accent-red)]">
                      O
                    </span>
                    <span className="rounded bg-[var(--paper-surface)] py-1 text-[var(--accent-pen)]">
                      S
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)]/85 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      Dots &amp; Boxes
                    </span>
                    <span className="font-hand text-xs font-bold text-[var(--accent-green)]">
                      +1 box
                    </span>
                  </div>
                  <svg viewBox="0 0 110 38" className="mt-1.5 h-8 w-full" aria-hidden="true">
                    <rect
                      x="18"
                      y="6"
                      width="26"
                      height="26"
                      fill="var(--accent-green)"
                      fillOpacity="0.16"
                      stroke="var(--accent-green)"
                      strokeWidth="2"
                    />
                    <path
                      d="M44 6H70M70 6V32"
                      stroke="var(--accent-pen)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    {[18, 44, 70, 96].map((x) =>
                      [6, 32].map((y) => (
                        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill="var(--ink-primary)" />
                      )),
                    )}
                  </svg>
                </div>

                <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--paper-surface)] px-3 py-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink-primary)]">Battleship</span>
                    <span className="font-mono-code text-[11px] font-semibold text-[var(--accent-red)]">
                      B4 • HIT
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom pencil annotation */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-paper)] pt-3 text-xs text-[var(--ink-muted)]">
              <span className="font-hand text-sm text-[var(--ink-secondary)]">
                Light paper &amp; dark ink themes built in
              </span>
              <span className="font-mono-code rounded bg-[var(--paper-alt)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                Wi-Fi / Hotspot / Pass-and-Play
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
