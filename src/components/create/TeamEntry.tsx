import { type Accessor, type Component, For } from 'solid-js'

import { NATIONS } from '../../data'
import type { NewTeam } from '../../types'

import styles from './CreateGame.module.css'

interface TeamEntryProps {
  onChange: (
    args: Pick<NewTeam, 'id'> &
      (Pick<NewTeam, 'playerName'> | Pick<NewTeam, 'nation'>)
  ) => void
  onRemove: (id: string) => void
  team: Accessor<NewTeam>
  teams: NewTeam[]
}

const SORTED_NATIONS = NATIONS.toSorted((a, b) => a.astOrder - b.astOrder)

export const TeamEntry: Component<TeamEntryProps> = (props) => {
  const teamId = () => props.team().id

  const boxShadow = () => {
    const color = props.team().nation?.color
    return color ? { 'box-shadow': `inset 8px 0 0 ${color}` } : {}
  }

  return (
    <div class={styles.teamEntry} style={boxShadow()}>
      <label>Nation:</label>
      <select
        onChange={(e) =>
          props.onChange({
            id: teamId(),
            nation: NATIONS.find((n) => n.name === e.currentTarget.value)
          })
        }
        value={props.team().nation?.name ?? ''}
      >
        <option value="">Select a nation...</option>
        <For each={SORTED_NATIONS}>
          {(n) => (
            <option
              value={n.name}
              disabled={props.teams.some(
                (t) => t.id !== teamId() && t.nation?.name === n.name
              )}
            >
              {n.name}
            </option>
          )}
        </For>
      </select>

      <label>Player Name:</label>
      <input
        onChange={(e) =>
          props.onChange({ id: teamId(), playerName: e.currentTarget.value })
        }
        value={props.team().playerName}
      />

      <span class={styles.removeTeam} onClick={() => props.onRemove(teamId())}>
        x
      </span>
    </div>
  )
}
