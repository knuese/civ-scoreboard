import { sumBy } from 'es-toolkit'
import type { Component } from 'solid-js'

import { Card, type CardConfig } from '../../../data'
import { CATEGORY_COLORS } from '../../../data/cards'

import styles from './CivCards.module.css'

interface CivCardProps {
  config: CardConfig
  disabled: boolean
  onClick: () => void
  ownedCards: Card[]
  purchased: boolean
}

export const CivCard: Component<CivCardProps> = (props) => {
  const colors = () => {
    const categories = props.config.categories
    const cat0 = categories[0]
    const cat1 = categories[1] ?? cat0

    return `${CATEGORY_COLORS[cat0]} 50%, ${CATEGORY_COLORS[cat1]} 50%`
  }

  const cost = () => {
    const origCost = props.config.cost
    const credits = sumBy(props.ownedCards, (o) => props.config.credits[o] ?? 0)
    return Math.max(origCost - credits, 0)
  }

  return (
    <div
      class={{
        [styles.civCard]: true,
        [styles.disabled]: props.disabled,
        [styles.purchased]: props.purchased
      }}
      onClick={() => !props.disabled && props.onClick()}
      title={props.disabled ? 'prerequisites not met' : undefined}
    >
      <div
        class={styles.category}
        style={{ background: `linear-gradient(to right, ${colors()})` }}
      />
      <b>{props.config.name}</b>
      <b class={styles.value}>{props.purchased ? props.config.cost : cost()}</b>
    </div>
  )
}
