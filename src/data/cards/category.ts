export enum CardCategory {
  Arts,
  Civics,
  Crafts,
  Religion,
  Sciences
}

export const CATEGORY_COLORS: Record<CardCategory, string> = {
  [CardCategory.Arts]: '#00a0f0',
  [CardCategory.Civics]: '#ff0000',
  [CardCategory.Crafts]: '#f0b400',
  [CardCategory.Religion]: '#f5ef07',
  [CardCategory.Sciences]: '#66c91d'
}
