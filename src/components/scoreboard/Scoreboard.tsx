import { createSignal, Show, useContext } from 'solid-js'

import { GameContext } from '../../context'
import { SelectedTeam } from './SelectedTeam.tsx'
import { ScoreTable } from './table/ScoreTable.tsx'

import styles from './Scoreboard.module.css'

export const Scoreboard = () => {
  const { game } = useContext(GameContext)
  const [selectedTeam, setSelectedTeam] = createSignal<string>()

  return (
    <div class={`tab-content ${styles.scoreboard}`}>
      <ScoreTable
        setSelectedTeam={setSelectedTeam}
        teams={game.teams}
        teamData={game.teamData}
      />
      <Show when={selectedTeam()}>
        {(tmId) => (
          <SelectedTeam team={game.teams.find((tm) => tm.id === tmId())!} />
        )}
      </Show>
    </div>
  )
}
