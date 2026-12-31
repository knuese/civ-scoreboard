import { sum } from 'es-toolkit'
import { useContext } from 'solid-js'

import { GameContext } from '../context'
import { CIV_CARDS } from '../data'

export const calculateScore = (teamId: string) => {
  const { game } = useContext(GameContext)
  const data = game[teamId].score

  const cities = data.cities * 50
  const cards = sum(data.cards.map((c) => CIV_CARDS[c].cost))
  const ast = data.ast * 100

  return { cities, cards, ast, total: cities + cards + ast }
}
