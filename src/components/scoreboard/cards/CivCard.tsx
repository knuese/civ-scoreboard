import type { Component } from 'solid-js'

import { Card, type CardConfig } from '../../../data'
import { CATEGORY_COLORS } from '../../../data/cards'

import styles from './CivCards.module.css'

interface CivCardProps {
  config: CardConfig
  purchased: boolean
  playerCards: Card[]
}

export const CivCard: Component<CivCardProps> = (props) => {
  const colors = () => {
    const categories = props.config.categories
    const cat0 = categories[0]
    const cat1 = categories[1] ?? cat0

    return `${CATEGORY_COLORS[cat0]} 50%, ${CATEGORY_COLORS[cat1]} 50%`
  }

  const disabled = () =>
    props.config.prerequisites.some((p) => !props.playerCards.includes(p))

  return (
    <div
      class={{ [styles.civCard]: true, [styles.disabledCard]: disabled() }}
      title={disabled() ? 'prerequisites not met' : undefined}
    >
      <div
        class={styles.category}
        style={{ background: `linear-gradient(to right, ${colors()})` }}
      />
      <b>{props.config.name}</b>
      <b class={styles.value}>{props.config.cost}</b>
    </div>
  )
}
