import { groupBy, sortBy } from 'es-toolkit'
import { type Component, createMemo, For } from 'solid-js'

import { Card, CardCategory, CIV_CARDS } from '../../../data'
import { CivCard } from './CivCard.tsx'

import styles from './CivCards.module.css'

interface CivCardsProps {
  playerCards: Card[]
}

const CATEGORY_SORT: number[] = [
  CardCategory.Crafts,
  CardCategory.Arts,
  CardCategory.Sciences,
  CardCategory.Religion,
  CardCategory.Civics
]

export const CivCards: Component<CivCardsProps> = (props) => {
  const cards = createMemo(() => {
    const grouped = groupBy(Object.values(CIV_CARDS), (c) => c.categories[0])
    const sortedByCategory = sortBy(Object.entries(grouped), [
      ([cat]) => CATEGORY_SORT.indexOf(Number(cat))
    ])

    return sortedByCategory.map(([, grp]) =>
      grp.map((c) => ({ ...c, purchased: props.playerCards.includes(c.id) }))
    )
  })

  return (
    <div>
      <For each={cards()}>
        {(cs) => (
          <div class={styles.civCards}>
            <For each={sortBy(cs, ['cost'])}>
              {(c) => (
                <CivCard
                  config={c}
                  purchased={false}
                  playerCards={props.playerCards}
                />
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  )
}
