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

export type SortCol = keyof Score | 'total'
export type SortDir = 'asc' | 'desc'

export const ScoreTable: Component<ScoreTableProps> = (props) => {
  const { game } = useContext(GameContext)
  const [sortBy, setSortBy] = createSignal<SortCol>()
  const [sortDir, setSortDir] = createSignal<SortDir>()

  const sortedTeams = createMemo(() => {
    const by = sortBy()
    const dir = sortDir()

    let teams = Object.values(game).map((tm) => {
      const score = calculateScore(tm.id)
      return { ...tm, cards: score.cards, total: score.total }
    })

    if (by && dir) {
      if (by === 'cards' || by === 'total') {
        teams = orderBy(teams, [by], [dir])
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
          <Header
            key="cards"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
          <Header
            key="ast"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
          <Header
            key="total"
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
          />
        </tr>
      </thead>
      <tbody>
        <For each={sortedTeams()}>
          {(tm) => {
            const score = calculateScore(tm.id)

            return (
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
                <td>{score.cards}</td>
                <td>
                  <TableInput key="ast" team={tm} />
                </td>
                <td>
                  <b>{score.total}</b>
                </td>
              </tr>
            )
          }}
        </For>
      </tbody>
    </table>
  )
}
