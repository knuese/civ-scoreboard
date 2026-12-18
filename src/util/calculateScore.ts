import { useContext } from 'solid-js'

import { GameContext } from '../context'

export const calculateScore = (teamId: string) => {
  const { game } = useContext(GameContext)
  const data = game.teamData[teamId]

  return data.cities * 50 + data.ast * 100
}
