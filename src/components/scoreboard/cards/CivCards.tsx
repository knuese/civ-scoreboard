import { groupBy, sortBy, xor } from 'es-toolkit'
import {
  type Accessor,
  type Component,
  createMemo,
  For,
  useContext
} from 'solid-js'

import { GameContext } from '../../../context'
import { Card, CardCategory, CIV_CARDS } from '../../../data'
import { CivCard } from './CivCard.tsx'

import styles from './CivCards.module.css'

interface CivCardsProps {
  teamId: Accessor<string>
}

const CATEGORY_SORT: number[] = [
  CardCategory.Crafts,
  CardCategory.Arts,
  CardCategory.Sciences,
  CardCategory.Religion,
  CardCategory.Civics
]

export const CivCards: Component<CivCardsProps> = (props) => {
  const { game, updateGame } = useContext(GameContext)

  const ownedCards = () => game[props.teamId()].score.cards

  const cards = createMemo(() => {
    const grouped = groupBy(Object.values(CIV_CARDS), (c) => c.categories[0])
    const sortedByCategory = sortBy(Object.entries(grouped), [
      ([cat]) => CATEGORY_SORT.indexOf(Number(cat))
    ])

    return sortedByCategory.map(([, grp]) =>
      grp.map((c) => ({
        ...c,
        purchased: ownedCards().includes(c.id),
        disabled: c.prerequisites.some((p) => !ownedCards().includes(p))
      }))
    )
  })

  const toggleCard = (c: Card) => {
    const teamId = props.teamId()

    updateGame((prev) => {
      const curCards = prev[teamId].score.cards
      const newCards = xor(curCards, [c])

      // ensure all prerequisites are still met
      prev[teamId].score.cards = newCards.filter((n) =>
        CIV_CARDS[n].prerequisites.every((p) => newCards.includes(p))
      )
    })
  }

  return (
    <div>
      <For each={cards()}>
        {(cs) => (
          <div class={styles.civCards}>
            <For each={sortBy(cs, ['cost'])}>
              {(c) => (
                <CivCard
                  config={c}
                  disabled={c.disabled}
                  purchased={c.purchased}
                  ownedCards={ownedCards()}
                  onClick={() => toggleCard(c.id)}
                />
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  )
}
