import { FaSolidSquare } from 'solid-icons/fa'
import type { Component } from 'solid-js'

import type { Nation } from '../../data'

import styles from './Scoreboard.module.css'

interface NationTagProps {
  nation: Nation
  size?: number
}

export const NationTag: Component<NationTagProps> = (props) => (
  <div
    class={styles.nationTag}
    style={{ 'font-size': `${props.size ?? 12}px` }}
  >
    <FaSolidSquare style={{ color: props.nation.color }} />
    <b>{props.nation.name.toUpperCase()}</b>
  </div>
)
