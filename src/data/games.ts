export type GameId =
  | 'tic-tac-toe'
  | 'sos'
  | 'dots-and-boxes'
  | 'hangman'
  | 'npat'
  | 'battleship'

export type PaperPattern = 'ruled' | 'graph' | 'dotted'

export interface GameItem {
  id: GameId
  name: string
  tagline: string
  description: string
  players: string
  paperPattern: PaperPattern
  inkColorClass: string
  badgeBgClass: string
  tiltClass: string
  modes: string[]
}

export const GAMES: GameItem[] = [
  {
    id: 'tic-tac-toe',
    name: 'Tic-Tac-Toe',
    tagline: 'Three in a row, zero fluff.',
    description:
      'The timeless X-and-O duel drawn on crisp notebook squares. Quick rounds built for instant rematches on the same screen or across the room.',
    players: '2 Players',
    paperPattern: 'ruled',
    inkColorClass: 'text-[#C43E3B] dark:text-[#EA6E6B]',
    badgeBgClass: 'bg-[#C43E3B]/10 text-[#C43E3B] dark:bg-[#EA6E6B]/15 dark:text-[#EA6E6B]',
    tiltClass: 'md:-rotate-[0.6deg]',
    modes: ['Pass & Play', 'LAN'],
  },
  {
    id: 'sos',
    name: 'SOS',
    tagline: 'Every letter changes the board.',
    description:
      'Place an S or an O on a shared grid to chain sequences horizontally, vertically, or diagonally—scoring points while denying your opponent the next combo.',
    players: '2+ Players',
    paperPattern: 'graph',
    inkColorClass: 'text-[#23539F] dark:text-[#6BA3FF]',
    badgeBgClass: 'bg-[#23539F]/10 text-[#23539F] dark:bg-[#6BA3FF]/15 dark:text-[#6BA3FF]',
    tiltClass: 'md:rotate-[0.5deg]',
    modes: ['Pass & Play', 'LAN'],
  },
  {
    id: 'dots-and-boxes',
    name: 'Dots and Boxes',
    tagline: 'Claim territory one line at a time.',
    description:
      'Connect adjacent dots to close squares, initial your territory, and set up clever chain reactions on classic dot-grid paper.',
    players: '2+ Players',
    paperPattern: 'dotted',
    inkColorClass: 'text-[#2A6F4E] dark:text-[#58C18E]',
    badgeBgClass: 'bg-[#2A6F4E]/10 text-[#2A6F4E] dark:bg-[#58C18E]/15 dark:text-[#58C18E]',
    tiltClass: 'md:-rotate-[0.4deg]',
    modes: ['Pass & Play', 'LAN'],
  },
  {
    id: 'hangman',
    name: 'Hangman',
    tagline: 'Guess the word before the sketch finishes.',
    description:
      'Challenge a friend with custom secret words or test your vocabulary solo before the final ink stroke lands on the gallows.',
    players: '1–2 Players',
    paperPattern: 'ruled',
    inkColorClass: 'text-[#B7791F] dark:text-[#EAB354]',
    badgeBgClass: 'bg-[#B7791F]/10 text-[#9C6414] dark:bg-[#EAB354]/15 dark:text-[#EAB354]',
    tiltClass: 'md:rotate-[0.6deg]',
    modes: ['Solo & Pass & Play', 'LAN'],
  },
  {
    id: 'npat',
    name: 'Name, Place, Animal, Thing',
    tagline: 'Fast thinking under a letter timer.',
    description:
      'A schoolyard favorite turned digital. Roll a letter, fill every category before time runs out, and score unique answers against friends.',
    players: '2+ Players',
    paperPattern: 'ruled',
    inkColorClass: 'text-[#6B46C1] dark:text-[#B794F4]',
    badgeBgClass: 'bg-[#6B46C1]/10 text-[#6B46C1] dark:bg-[#B794F4]/15 dark:text-[#B794F4]',
    tiltClass: 'md:-rotate-[0.5deg]',
    modes: ['Pass & Play', 'LAN'],
  },
  {
    id: 'battleship',
    name: 'Battleship',
    tagline: 'Hidden fleets on coordinate grids.',
    description:
      'Arrange your naval fleet in secret, call out grid coordinates, and track hits and misses across twin ocean charts.',
    players: '2 Players',
    paperPattern: 'graph',
    inkColorClass: 'text-[#1D6B82] dark:text-[#67C7E2]',
    badgeBgClass: 'bg-[#1D6B82]/10 text-[#1D6B82] dark:bg-[#67C7E2]/15 dark:text-[#67C7E2]',
    tiltClass: 'md:rotate-[0.4deg]',
    modes: ['Pass & Play', 'LAN'],
  },
]
