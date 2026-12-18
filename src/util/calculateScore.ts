import { useContext } from 'solid-js'

import { GameContext } from '../context'

export const calculateScore = (teamId: string) => {
  const { game } = useContext(GameContext)
  const data = game[teamId].score

  return data.cities * 50 + data.ast * 100
}
