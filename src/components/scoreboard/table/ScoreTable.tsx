import { orderBy } from 'es-toolkit'
import {
  type Component,
  createMemo,
  createSignal,
  For,
  type Setter,
  useContext
} from 'solid-js'

import type { Score } from '../../../context'
import { GameContext } from '../../../context'
import { calculateScore } from '../../../util/calculateScore.ts'
import { NationTag } from '../NationTag.tsx'
import { Header } from './Header.tsx'
import { TableInput } from './TableInput.tsx'

import styles from './ScoreTable.module.css'

interface ScoreTableProps {
  setSelectedTeam: Setter<string | undefined>
}

export type SortCol = keyof Score | 'totalScore'
export type SortDir = 'asc' | 'desc'

export const ScoreTable: Component<ScoreTableProps> = (props) => {
  const { game } = useContext(GameContext)
  const [sortBy, setSortBy] = createSignal<SortCol>()
  const [sortDir, setSortDir] = createSignal<SortDir>()

  const sortedTeams = createMemo(() => {
    const by = sortBy()
    const dir = sortDir()

    let teams = Object.values(game).map((tm) => ({
      ...tm,
      totalScore: calculateScore(tm.id)
    }))

    if (by && dir) {
      if (by === 'totalScore') {
        teams = orderBy(teams, ['score'], [dir])
      } else {
        teams = orderBy(teams, [(tm) => tm.score[by]], [dir])
      }
    } else {
      teams = orderBy(teams, [(tm) => tm.nation.astOrder], ['asc'])
    }

    return teams
  })

  return (
    <table class={styles.scoresTable}>
      <thead>
        <tr>
          <th></th>
          {/* TODO make cards sortable */}
          <Header
            key="population"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
          <Header
            key="cities"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
          <th>CARDS</th>
          <Header
            key="ast"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
          <Header
            key="totalScore"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
        </tr>
      </thead>
      <tbody>
        <For each={sortedTeams()}>
          {(tm) => (
            <tr onClick={() => props.setSelectedTeam(tm.id)}>
              <td>
                <div class={styles.teamCell}>
                  <NationTag nation={tm.nation} size={20} />
                  <span class={styles.player}>{tm.playerName}</span>
                </div>
              </td>
              <td>
                <TableInput key="population" team={tm} />
              </td>
              <td>
                <TableInput key="cities" team={tm} />
              </td>
              <td>0</td>
              <td>
                <TableInput key="ast" team={tm} />
              </td>
              <td>
                <b>{calculateScore(tm.id)}</b>
              </td>
            </tr>
          )}
        </For>
      </tbody>
    </table>
  )
}
