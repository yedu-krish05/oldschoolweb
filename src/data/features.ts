export interface FeatureItem {
  id: string
  iconName: 'book' | 'users' | 'wifi' | 'plane-off' | 'award' | 'bar-chart'
  title: string
  description: string
  marginNote: string
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'six-games',
    iconName: 'book',
    title: 'Six Classic Games, One Notebook',
    description:
      'Tic-Tac-Toe, SOS, Dots and Boxes, Hangman, Name Place Animal Thing, and Battleship—unified under one nostalgic pen-and-paper interface.',
    marginNote: '6 classics',
  },
  {
    id: 'local-multiplayer',
    iconName: 'users',
    title: 'Local Pass-and-Play',
    description:
      'Hand the phone across the desk or kitchen table. Smooth turn handoffs keep everyone in the match on a single Android device.',
    marginNote: '1 device',
  },
  {
    id: 'lan-multiplayer',
    iconName: 'wifi',
    title: 'Wi-Fi & Hotspot LAN Play',
    description:
      'Play head-to-head across separate Android phones over local Wi-Fi or a mobile hotspot—fast peer connections without needing an online server.',
    marginNote: 'Local LAN',
  },
  {
    id: 'offline-friendly',
    iconName: 'plane-off',
    title: 'Offline-Friendly by Design',
    description:
      'Built for commutes, classrooms, flights, and low-signal trips. Open Old School anytime and play without an internet connection.',
    marginNote: 'No internet',
  },
  {
    id: 'profiles-achievements',
    iconName: 'award',
    title: 'Player Profiles & Achievements',
    description:
      'Create distinct player profiles, switch between light paper and dark ink themes, and unlock milestones as you master each board.',
    marginNote: 'Profiles',
  },
  {
    id: 'match-history',
    iconName: 'bar-chart',
    title: 'Match History & Scores',
    description:
      'Keep score automatically with persistent match logs, win-loss records, and game-by-game statistics stored right on your device.',
    marginNote: 'Scorecard',
  },
]
