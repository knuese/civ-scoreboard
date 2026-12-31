import { FaSolidClose } from 'solid-icons/fa'
import { createSignal, Show, useContext } from 'solid-js'

import { GameContext } from '../../context'
import { CivCards } from './cards/CivCards.tsx'
import { NationTag } from './NationTag.tsx'
import { ScoreTable } from './table/ScoreTable.tsx'

import styles from './Scoreboard.module.css'

export const Scoreboard = () => {
  const { game } = useContext(GameContext)
  const [selectedTeam, setSelectedTeam] = createSignal<string>()

  return (
    <div class={`tab-content ${styles.scoreboard}`}>
      <ScoreTable setSelectedTeam={setSelectedTeam} />
      <Show when={selectedTeam()}>
        {(tmId) => (
          <div class={styles.selectedTeam}>
            <div class={styles.header}>
              <span
                class={styles.closeTeam}
                title="Close"
                onClick={() => setSelectedTeam()}
              >
                <FaSolidClose />
              </span>
              <NationTag nation={game[tmId()].nation} size={32} />
            </div>
            <CivCards teamId={tmId} />
          </div>
        )}
      </Show>
    </div>
  )
}
