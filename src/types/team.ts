import type { Nation } from '../data'

export interface Team {
  id: string
  playerName: string
  nation: Nation
}

export interface NewTeam {
  id: string
  playerName?: string | undefined
  nation?: Nation | undefined
}
