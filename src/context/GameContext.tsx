import { createContext } from 'solid-js'
import type { Team } from '../types'

export interface Game {
  teams: Team[]
}

export const GameContext = createContext<Game>({ teams: [] })
