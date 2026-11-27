import type { CardCategory } from './category.ts'

export interface AdvancementCard {
  id: string
  name: string
  categories: CardCategory[]
  cost: number
}
