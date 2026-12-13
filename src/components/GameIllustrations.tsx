import type { GameId } from '../data/games'

interface IllustrationProps {
  gameId: GameId
  className?: string
}

export function GameIllustration({ gameId, className = '' }: IllustrationProps) {
  switch (gameId) {
    case 'tic-tac-toe':
      return <TicTacToeIllustration className={className} />
    case 'sos':
      return <SosIllustration className={className} />
    case 'dots-and-boxes':
      return <DotsAndBoxesIllustration className={className} />
    case 'hangman':
      return <HangmanIllustration className={className} />
    case 'npat':
      return <NpatIllustration className={className} />
    case 'battleship':
      return <BattleshipIllustration className={className} />
  }
}

function TicTacToeIllustration({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      {/* Grid lines with hand-drawn character */}
      <path
        d="M66 18C66.4 45 65.8 75 66.2 102M114 18C113.6 46 114.2 76 113.8 102"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M28 45C68 44.6 112 45.4 152 44.8M28 75C68 75.4 112 74.7 152 75.2"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* X marks */}
      <path
        d="M39 24L53 38M53 24L39 38"
        stroke="var(--accent-red)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M83 53L97 67M97 53L83 67"
        stroke="var(--accent-red)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M126 83L140 97M140 83L126 97"
        stroke="var(--accent-red)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* O marks */}
      <circle cx="90" cy="31" r="8" stroke="var(--accent-pen)" strokeWidth="2.6" />
      <circle cx="46" cy="90" r="8" stroke="var(--accent-pen)" strokeWidth="2.6" />
      {/* Winning diagonal strike */}
      <path
        d="M34 19L145 101"
        stroke="var(--accent-red)"
        strokeOpacity="0.7"
        strokeWidth="2.2"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SosIllustration({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      {/* 4x3 compact square grid */}
      <rect
        x="34"
        y="16"
        width="112"
        height="88"
        rx="4"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M62 16V104M90 16V104M118 16V104M34 45H146M34 74H146"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      {/* Highlighted SOS sequence */}
      <path
        d="M44 31L136 89"
        stroke="var(--accent-pen)"
        strokeOpacity="0.45"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <text x="48" y="37" textAnchor="middle" fill="var(--accent-pen)" fontSize="18" fontWeight="700" fontFamily="Fraunces, serif">
        S
      </text>
      <text x="76" y="66" textAnchor="middle" fill="var(--accent-red)" fontSize="18" fontWeight="700" fontFamily="Fraunces, serif">
        O
      </text>
      <text x="104" y="95" textAnchor="middle" fill="var(--accent-pen)" fontSize="18" fontWeight="700" fontFamily="Fraunces, serif">
        S
      </text>
      <text x="104" y="37" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="16" fontWeight="600" fontFamily="Fraunces, serif">
        O
      </text>
      <text x="132" y="66" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="16" fontWeight="600" fontFamily="Fraunces, serif">
        S
      </text>
    </svg>
  )
}

function DotsAndBoxesIllustration({ className }: { className: string }) {
  const cols = [42, 74, 106, 138]
  const rows = [24, 58, 92]

  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      {/* Claimed box shading */}
      <rect x="42" y="24" width="32" height="34" fill="var(--accent-green)" fillOpacity="0.14" />
      <rect x="74" y="58" width="32" height="34" fill="var(--accent-pen)" fillOpacity="0.14" />

      {/* Drawn edges */}
      <path
        d="M42 24H74V58H42V24Z"
        stroke="var(--accent-green)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M74 24H106M106 24V58M74 58H106V92H74V58Z"
        stroke="var(--accent-pen)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M106 58H138M138 58V92"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="2.2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Initials inside completed boxes */}
      <text x="58" y="46" textAnchor="middle" fill="var(--accent-green)" fontSize="13" fontWeight="700" fontFamily="Kalam, cursive">
        A
      </text>
      <text x="90" y="80" textAnchor="middle" fill="var(--accent-pen)" fontSize="13" fontWeight="700" fontFamily="Kalam, cursive">
        B
      </text>

      {/* Dots */}
      {rows.map((y) =>
        cols.map((x) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="3.6"
            fill="var(--ink-primary)"
          />
        )),
      )}
    </svg>
  )
}

function HangmanIllustration({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      {/* Gallows sketch */}
      <path
        d="M28 100H78M42 100V22H84V34"
        stroke="currentColor"
        strokeOpacity="0.72"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 36L56 22"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Sketched figure */}
      <circle cx="84" cy="43" r="9" stroke="var(--accent-amber)" strokeWidth="2.4" />
      <path
        d="M84 52V74M84 58L73 66M84 58L95 66M84 74L76 87"
        stroke="var(--accent-amber)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Blank letter slots */}
      <path
        d="M104 94H116M121 94H133M138 94H150M155 94H167"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <text x="110" y="88" textAnchor="middle" fill="var(--accent-pen)" fontSize="14" fontWeight="700" fontFamily="Kalam, cursive">
        P
      </text>
      <text x="144" y="88" textAnchor="middle" fill="var(--accent-pen)" fontSize="14" fontWeight="700" fontFamily="Kalam, cursive">
        N
      </text>
      <text x="135" y="42" textAnchor="middle" fill="var(--accent-red)" fontSize="12" fontFamily="Kalam, cursive">
        A, E, R ✕
      </text>
    </svg>
  )
}

function NpatIllustration({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      {/* Notebook table */}
      <rect
        x="18"
        y="20"
        width="144"
        height="82"
        rx="6"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.8"
      />
      <path
        d="M18 44H162M54 20V102M90 20V102M126 20V102"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />
      {/* Letter badge */}
      <circle cx="32" cy="14" r="11" fill="#6B46C1" fillOpacity="0.16" stroke="#6B46C1" strokeWidth="1.8" />
      <text x="32" y="18" textAnchor="middle" fill="#6B46C1" fontSize="12" fontWeight="700" fontFamily="Fraunces, serif">
        M
      </text>
      {/* Column headings */}
      <text x="36" y="36" textAnchor="middle" fill="currentColor" fillOpacity="0.72" fontSize="8.5" fontWeight="700">
        NAME
      </text>
      <text x="72" y="36" textAnchor="middle" fill="currentColor" fillOpacity="0.72" fontSize="8.5" fontWeight="700">
        PLACE
      </text>
      <text x="108" y="36" textAnchor="middle" fill="currentColor" fillOpacity="0.72" fontSize="8.5" fontWeight="700">
        ANIMAL
      </text>
      <text x="144" y="36" textAnchor="middle" fill="currentColor" fillOpacity="0.72" fontSize="8.5" fontWeight="700">
        THING
      </text>

      {/* Handwritten row 1 */}
      <text x="36" y="64" textAnchor="middle" fill="var(--accent-pen)" fontSize="11" fontFamily="Kalam, cursive">
        Maya
      </text>
      <text x="72" y="64" textAnchor="middle" fill="var(--accent-pen)" fontSize="11" fontFamily="Kalam, cursive">
        Milan
      </text>
      <text x="108" y="64" textAnchor="middle" fill="var(--accent-pen)" fontSize="11" fontFamily="Kalam, cursive">
        Moth
      </text>
      <text x="144" y="64" textAnchor="middle" fill="var(--accent-pen)" fontSize="11" fontFamily="Kalam, cursive">
        Map
      </text>

      {/* Score stamp */}
      <rect x="118" y="76" width="38" height="18" rx="4" fill="var(--accent-green)" fillOpacity="0.15" />
      <text x="137" y="88" textAnchor="middle" fill="var(--accent-green)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        +40
      </text>
    </svg>
  )
}

function BattleshipIllustration({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      {/* Coordinate grid */}
      <rect
        x="36"
        y="22"
        width="108"
        height="84"
        rx="4"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.8"
      />
      <path
        d="M57.6 22V106M79.2 22V106M100.8 22V106M122.4 22V106M36 43H144M36 64H144M36 85H144"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.4"
      />
      {/* Axis markers */}
      <text x="46" y="16" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">
        A
      </text>
      <text x="68" y="16" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">
        B
      </text>
      <text x="90" y="16" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">
        C
      </text>
      <text x="112" y="16" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">
        D
      </text>
      <text x="134" y="16" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="JetBrains Mono, monospace">
        E
      </text>

      {/* Ship hull silhouette across 3 cells */}
      <rect
        x="61"
        y="47"
        width="58"
        height="13"
        rx="6.5"
        fill="#1D6B82"
        fillOpacity="0.22"
        stroke="#1D6B82"
        strokeWidth="2"
      />
      {/* Hit X marks */}
      <path
        d="M65 50L72 57M72 50L65 57M87 50L94 57M94 50L87 57"
        stroke="var(--accent-red)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Miss circles */}
      <circle cx="47" cy="32.5" r="3.5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
      <circle cx="111.5" cy="95.5" r="3.5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
    </svg>
  )
}
