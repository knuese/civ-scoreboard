import type { Component } from 'solid-js'

import type { Team } from '../../types'
import { NationTag } from './NationTag.tsx'

import styles from './SelectedTeam.module.css'

interface SelectedTeamProps {
  team: Team
}

export const SelectedTeam: Component<SelectedTeamProps> = (props) => {
  return (
    <div class={styles.selectedTeam}>
      <NationTag nation={props.team.nation} size={32} />{' '}
    </div>
  )
}
