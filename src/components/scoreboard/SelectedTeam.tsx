import type { Component } from 'solid-js'

import type { Game } from '../../context'
import { CivCards } from './cards/CivCards.tsx'
import { NationTag } from './NationTag.tsx'

import styles from './SelectedTeam.module.css'

interface SelectedTeamProps {
  team: Game[keyof Game]
}

export const SelectedTeam: Component<SelectedTeamProps> = (props) => {
  return (
    <div class={styles.selectedTeam}>
      <NationTag nation={props.team.nation} size={32} />{' '}
      <CivCards playerCards={props.team.score.cards} />
    </div>
  )
}
