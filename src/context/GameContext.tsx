import { createContext, type StoreSetter } from 'solid-js'

import { CivCard } from '../data'
import type { Team } from '../types'

export interface Score {
  population: number
  cards: CivCard[]
  cities: number
  ast: number
}

export type Game = Record<string, Team & { score: Score }>

export const GameContext = createContext<{
  game: Game
  updateGame: StoreSetter<Game>
}>({
  game: {},
  updateGame: () => {}
})
