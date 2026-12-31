import { type Component, useContext } from 'solid-js'

import { GameContext, type Score } from '../../../context'
import type { Team } from '../../../types'

type Key = keyof Omit<Score, 'cards'>

interface TableInputProps {
  key: Key
  team: Team
}

const INPUT_MAX: Record<Key, number> = {
  population: 55,
  cities: 9,
  ast: 16
}

export const TableInput: Component<TableInputProps> = (props) => {
  const { game, updateGame } = useContext(GameContext)

  return (
    <input
      id={`${props.team.id}-${props.key}-input`}
      type="number"
      min={0}
      max={INPUT_MAX[props.key]}
      value={game[props.team.id].score[props.key] ?? 0}
      onClick={(e) => e.stopPropagation()}
      onChange={(e) => {
        const value = Math.min(
          Number(e.currentTarget.value),
          INPUT_MAX[props.key]
        )

        updateGame((prev) => {
          prev[props.team.id].score[props.key] = value
        })
      }}
    />
  )
}
