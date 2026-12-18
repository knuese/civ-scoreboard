import { orderBy } from 'es-toolkit'
import {
  type Component,
  createMemo,
  createSignal,
  For,
  type Setter
} from 'solid-js'

import type { Game, TeamData } from '../../../context/GameContext.tsx'
import type { Team } from '../../../types'
import { calculateScore } from '../../../util/calculateScore.ts'
import { NationTag } from '../NationTag.tsx'
import { Header } from './Header.tsx'
import { TableInput } from './TableInput.tsx'

import styles from './ScoreTable.module.css'

interface ScoreTableProps {
  setSelectedTeam: Setter<string | undefined>
  teams: Team[]
  teamData: Game['teamData']
}

export type SortCol = keyof TeamData | 'score'
export type SortDir = 'asc' | 'desc'

export const ScoreTable: Component<ScoreTableProps> = (props) => {
  const [sortBy, setSortBy] = createSignal<SortCol>()
  const [sortDir, setSortDir] = createSignal<SortDir>()

  const sortedTeams = createMemo(() => {
    const by = sortBy()
    const dir = sortDir()

    let teams = props.teams.map((tm) => ({
      ...tm,
      score: calculateScore(tm.id)
    }))

    if (by && dir) {
      if (by === 'score') {
        teams = orderBy(teams, ['score'], [dir])
      } else {
        teams = orderBy(teams, [(tm) => props.teamData[tm.id][by]], [dir])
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
            key="score"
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
  )
}
