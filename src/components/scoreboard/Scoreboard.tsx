import { createMemo, createSignal, For, useContext } from 'solid-js'
import { GameContext } from '../../context'

import styles from './Scoreboard.module.css'
import { NationTag } from './NationTag.tsx'

export const Scoreboard = () => {
  const game = useContext(GameContext)
  const [selectedTeam, setSelectedTeam] = createSignal<string>()

  // TODO sort by score
  const sortedTeams = createMemo(() =>
    game.teams.toSorted((a, b) => a.playerName.localeCompare(b.playerName))
  )

  return (
    <div class="tab-content">
      <table class={styles.scoresTable}>
        <thead>
          <tr>
            <th></th>
            <th>CITIES</th>
            <th>CARDS</th>
            <th>AST</th>
            <th>SCORE</th>
          </tr>
        </thead>
        <tbody>
          <For each={sortedTeams()} keyed={(tm) => tm.id}>
            {(tm) => (
              <tr onClick={() => setSelectedTeam(tm().id)}>
                <td>
                  <div class={styles.teamCell}>
                    <NationTag nation={tm().nation} size={20} />
                    <span class={styles.player}>{tm().playerName}</span>
                  </div>
                </td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>
                  <b>0</b>
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
      {selectedTeam()}
    </div>
  )
}
