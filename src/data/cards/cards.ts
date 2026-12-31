import { CardCategory } from './category.ts'

export enum Card {
  Agriculture = 'agriculture',
  Architecture = 'architecture',
  Astronomy = 'astronomy',
  ClothMaking = 'clothMaking',
  Coinage = 'coinage',
  Deism = 'deism',
  Democracy = 'democracy',
  DramaAndPoetry = 'dramaAndPoetry',
  Enlightenment = 'enlightenment',
  Engineering = 'engineering',
  Law = 'law',
  Literacy = 'literacy',
  Mathematics = 'mathematics',
  Medicine = 'medicine',
  Metalworking = 'metalworking',
  Military = 'military',
  Mining = 'mining',
  Monotheism = 'monotheism',
  Music = 'music',
  Mysticism = 'mysticism',
  Philosophy = 'philosophy',
  Pottery = 'pottery',
  Roadbuilding = 'roadbuilding',
  Theology = 'theology'
}

export interface CardConfig {
  id: Card
  name: string
  categories: CardCategory[]
  cost: number
  credits: Partial<Record<Card, number>>
  prerequisites: Card[]
}

export const CIV_CARDS: Record<Card, CardConfig> = {
  [Card.Agriculture]: {
    id: Card.Agriculture,
    name: 'Agriculture',
    categories: [CardCategory.Crafts],
    cost: 110,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10
    },
    prerequisites: []
  },
  [Card.Architecture]: {
    id: Card.Architecture,
    name: 'Architecture',
    categories: [CardCategory.Arts],
    cost: 120,
    credits: {
      [Card.Mathematics]: 5,
      [Card.DramaAndPoetry]: 5,
      [Card.Music]: 5,
      [Card.Literacy]: 5,
      [Card.Mysticism]: 5
    },
    prerequisites: []
  },
  [Card.Astronomy]: {
    id: Card.Astronomy,
    name: 'Astronomy',
    categories: [CardCategory.Sciences],
    cost: 80,
    credits: {
      [Card.Engineering]: 20,
      [Card.Coinage]: 20,
      [Card.Medicine]: 20,
      [Card.Mathematics]: 20
    },
    prerequisites: []
  },
  [Card.ClothMaking]: {
    id: Card.ClothMaking,
    name: 'Cloth Making',
    categories: [CardCategory.Crafts],
    cost: 45,
    credits: {
      [Card.Pottery]: 10,
      [Card.Agriculture]: 10,
      [Card.Metalworking]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10
    },
    prerequisites: []
  },
  [Card.Coinage]: {
    id: Card.Coinage,
    name: 'Coinage',
    categories: [CardCategory.Sciences],
    cost: 110,
    credits: {
      [Card.Engineering]: 20,
      [Card.Astronomy]: 20,
      [Card.Medicine]: 20,
      [Card.Mathematics]: 20
    },
    prerequisites: []
  },
  [Card.Deism]: {
    id: Card.Deism,
    name: 'Deism',
    categories: [CardCategory.Religion],
    cost: 80,
    credits: {
      [Card.Mysticism]: 15
    },
    prerequisites: []
  },
  [Card.Democracy]: {
    id: Card.Democracy,
    name: 'Democracy',
    categories: [CardCategory.Civics],
    cost: 200,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Agriculture]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10,
      [Card.DramaAndPoetry]: 10,
      [Card.Music]: 10,
      [Card.Architecture]: 10,
      [Card.Literacy]: 25
    },
    prerequisites: [Card.Law]
  },
  [Card.DramaAndPoetry]: {
    id: Card.DramaAndPoetry,
    name: 'Drama and Poetry',
    categories: [CardCategory.Arts],
    cost: 60,
    credits: {
      [Card.Mathematics]: 5,
      [Card.Architecture]: 5,
      [Card.Music]: 5,
      [Card.Literacy]: 5,
      [Card.Mysticism]: 5
    },
    prerequisites: []
  },
  [Card.Engineering]: {
    id: Card.Engineering,
    name: 'Engineering',
    categories: [CardCategory.Crafts, CardCategory.Sciences],
    cost: 140,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Agriculture]: 10,
      [Card.Astronomy]: 20,
      [Card.Coinage]: 20,
      [Card.Medicine]: 20,
      [Card.Mathematics]: 20
    },
    prerequisites: []
  },
  [Card.Enlightenment]: {
    id: Card.Enlightenment,
    name: 'Enlightenment',
    categories: [CardCategory.Religion],
    cost: 150,
    credits: {
      [Card.Mathematics]: 10,
      [Card.DramaAndPoetry]: 10,
      [Card.Music]: 10,
      [Card.Architecture]: 10,
      [Card.Literacy]: 10,
      [Card.Mysticism]: 15,
      [Card.Deism]: 15
    },
    prerequisites: []
  },
  [Card.Law]: {
    id: Card.Law,
    name: 'Law',
    categories: [CardCategory.Civics],
    cost: 170,
    credits: {
      [Card.Mathematics]: 5,
      [Card.DramaAndPoetry]: 5,
      [Card.Music]: 5,
      [Card.Architecture]: 15,
      [Card.Literacy]: 25
    },
    prerequisites: []
  },
  [Card.Literacy]: {
    id: Card.Literacy,
    name: 'Literacy',
    categories: [CardCategory.Arts, CardCategory.Civics],
    cost: 110,
    credits: {
      [Card.Mathematics]: 5,
      [Card.DramaAndPoetry]: 20,
      [Card.Music]: 5,
      [Card.Architecture]: 5,
      [Card.Mysticism]: 5
    },
    prerequisites: []
  },
  [Card.Mathematics]: {
    id: Card.Mathematics,
    name: 'Mathematics',
    categories: [CardCategory.Sciences, CardCategory.Arts],
    cost: 230,
    credits: {
      [Card.Engineering]: 20,
      [Card.Astronomy]: 20,
      [Card.Coinage]: 20,
      [Card.Medicine]: 20,
      [Card.DramaAndPoetry]: 5,
      [Card.Music]: 20,
      [Card.Architecture]: 5,
      [Card.Literacy]: 5,
      [Card.Mysticism]: 5
    },
    prerequisites: []
  },
  [Card.Medicine]: {
    id: Card.Medicine,
    name: 'Medicine',
    categories: [CardCategory.Sciences],
    cost: 140,
    credits: {
      [Card.Engineering]: 20,
      [Card.Coinage]: 20,
      [Card.Astronomy]: 20,
      [Card.Mathematics]: 20
    },
    prerequisites: []
  },
  [Card.Metalworking]: {
    id: Card.Metalworking,
    name: 'Metalworking',
    categories: [CardCategory.Crafts],
    cost: 80,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Agriculture]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10
    },
    prerequisites: []
  },
  [Card.Military]: {
    id: Card.Military,
    name: 'Military',
    categories: [CardCategory.Civics],
    cost: 180,
    credits: {
      [Card.Metalworking]: 20
    },
    prerequisites: []
  },
  [Card.Mining]: {
    id: Card.Mining,
    name: 'Mining',
    categories: [CardCategory.Crafts],
    cost: 180,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Agriculture]: 10,
      [Card.Engineering]: 10
    },
    prerequisites: [Card.Engineering]
  },
  [Card.Monotheism]: {
    id: Card.Monotheism,
    name: 'Monotheism',
    categories: [CardCategory.Religion],
    cost: 220,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Agriculture]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10,
      [Card.Mysticism]: 15,
      [Card.Deism]: 15,
      [Card.Enlightenment]: 15
    },
    prerequisites: [Card.Enlightenment]
  },
  [Card.Music]: {
    id: Card.Music,
    name: 'Music',
    categories: [CardCategory.Arts],
    cost: 60,
    credits: {
      [Card.Mathematics]: 5,
      [Card.DramaAndPoetry]: 5,
      [Card.Architecture]: 5,
      [Card.Literacy]: 5,
      [Card.Mysticism]: 5
    },
    prerequisites: []
  },
  [Card.Mysticism]: {
    id: Card.Mysticism,
    name: 'Mysticism',
    categories: [CardCategory.Religion, CardCategory.Arts],
    cost: 50,
    credits: {
      [Card.Mathematics]: 5,
      [Card.DramaAndPoetry]: 5,
      [Card.Architecture]: 5,
      [Card.Literacy]: 5,
      [Card.Music]: 5
    },
    prerequisites: []
  },
  [Card.Philosophy]: {
    id: Card.Philosophy,
    name: 'Philosophy',
    categories: [CardCategory.Civics],
    cost: 240,
    credits: {
      [Card.Engineering]: 20,
      [Card.Coinage]: 20,
      [Card.Astronomy]: 20,
      [Card.Medicine]: 20,
      [Card.Mathematics]: 25,
      [Card.Music]: 20,
      [Card.Literacy]: 25
    },
    prerequisites: [Card.Law]
  },
  [Card.Pottery]: {
    id: Card.Pottery,
    name: 'Pottery',
    categories: [CardCategory.Crafts],
    cost: 45,
    credits: {
      [Card.Agriculture]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Roadbuilding]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10
    },
    prerequisites: []
  },
  [Card.Roadbuilding]: {
    id: Card.Roadbuilding,
    name: 'Roadbuilding',
    categories: [CardCategory.Crafts],
    cost: 140,
    credits: {
      [Card.Pottery]: 10,
      [Card.ClothMaking]: 10,
      [Card.Metalworking]: 10,
      [Card.Agriculture]: 10,
      [Card.Mining]: 10,
      [Card.Engineering]: 10
    },
    prerequisites: [Card.Engineering]
  },
  [Card.Theology]: {
    id: Card.Theology,
    name: 'Theology',
    categories: [CardCategory.Religion],
    cost: 250,
    credits: {
      [Card.Engineering]: 20,
      [Card.Astronomy]: 20,
      [Card.Coinage]: 20,
      [Card.Medicine]: 20,
      [Card.Mathematics]: 25,
      [Card.Mysticism]: 15,
      [Card.Deism]: 15,
      [Card.Enlightenment]: 15
    },
    prerequisites: [Card.Enlightenment]
  }
}
