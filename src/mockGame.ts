import type { Game } from './context/GameContext.tsx'
import { NATIONS } from './data'

// TODO remove
export const MOCK_GAME: Game = {
  teams: [
    { id: 't1', nation: NATIONS[0], playerName: 'Player 1' },
    { id: 't2', nation: NATIONS[1], playerName: 'Player 2' },
    { id: 't3', nation: NATIONS[2], playerName: 'Player 3' },
    { id: 't4', nation: NATIONS[3], playerName: 'Player 4' },
    { id: 't5', nation: NATIONS[4], playerName: 'Player 5' },
    { id: 't6', nation: NATIONS[5], playerName: 'Player 6' },
    { id: 't7', nation: NATIONS[6], playerName: 'Player 7' },
    { id: 't8', nation: NATIONS[7], playerName: 'Player 8' }
  ]
}
