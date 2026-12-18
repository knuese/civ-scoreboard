import { createContext, type StoreSetter } from 'solid-js'

import type { Team } from '../types'

export interface Game {
  teams: Team[]
  teamData: Record<string, TeamData>
}

export interface TeamData {
  population: number
  cities: number
  ast: number
}

export const GameContext = createContext<{
  game: Game
  updateGame: StoreSetter<Game>
}>({
  game: {
    teams: [],
    teamData: {}
  },
  updateGame: () => {}
})
