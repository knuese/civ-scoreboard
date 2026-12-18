import { type Component, useContext } from 'solid-js'

import { GameContext, type TeamData } from '../../../context/GameContext.tsx'
import type { Team } from '../../../types'

interface TableInputProps {
  id: keyof TeamData
  team: Team
}

const INPUT_MAX: Record<keyof TeamData, number> = {
  population: 55,
  cities: 9,
  ast: 16
}

export const TableInput: Component<TableInputProps> = (props) => {
  const { game, updateGame } = useContext(GameContext)

  return (
    <input
      id={`${props.team.id}-${props.id}-input`}
      type="number"
      min={0}
      max={INPUT_MAX[props.id]}
      value={game.teamData[props.team.id]?.[props.id] ?? 0}
      onClick={(e) => {
        e.stopPropagation()
      }}
      onChange={(e) => {
        const value = Math.min(
          Number(e.currentTarget.value),
          INPUT_MAX[props.id]
        )

        updateGame((prev) => {
          prev.teamData[props.team.id][props.id] = value
        })
      }}
    />
  )
}
