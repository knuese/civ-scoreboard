import { createMemo, createSignal, For, Show, useContext } from 'solid-js'
import { GameContext } from '../../context'

import styles from './Scoreboard.module.css'
import { NationTag } from './NationTag.tsx'
import { SelectedTeam } from './SelectedTeam.tsx'
import { TableInput } from './TableInput.tsx'
import { calculateScore } from '../../util/calculateScore.ts'

export const Scoreboard = () => {
  const { game } = useContext(GameContext)
  const [selectedTeam, setSelectedTeam] = createSignal<string>()

  // TODO sort by score
  const sortedTeams = createMemo(() =>
    game.teams.toSorted((a, b) => a.playerName.localeCompare(b.playerName))
  )

  return (
    <div class="tab-content" style={{ gap: '20px' }}>
      <table class={styles.scoresTable}>
        <thead>
          <tr>
            <th></th>
            <th>POPULATION</th>
            <th>CITIES</th>
            <th>CARDS</th>
            <th>AST</th>
            <th>SCORE</th>
          </tr>
        </thead>
        <tbody>
          <For each={sortedTeams()}>
            {(tm) => (
              <tr onClick={() => setSelectedTeam(tm.id)}>
                <td>
                  <div class={styles.teamCell}>
                    <NationTag nation={tm.nation} size={20} />
                    <span class={styles.player}>{tm.playerName}</span>
                  </div>
                </td>
                <td>
                  <TableInput id="population" team={tm} />
                </td>
                <td>
                  <TableInput id="cities" team={tm} />
                </td>
                <td>0</td>
                <td>
                  <TableInput id="ast" team={tm} />
                </td>
                <td>
                  <b>{calculateScore(tm.id)}</b>
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
      <Show when={selectedTeam()}>
        {(tmId) => (
          <SelectedTeam team={game.teams.find((tm) => tm.id === tmId())!} />
        )}
      </Show>
    </div>
  )
}
