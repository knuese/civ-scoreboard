import { CardCategory } from './category.ts'

export enum CivCard {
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

export interface TCivCard {
  name: string
  categories: CardCategory[]
  cost: number
  credits: Partial<Record<CivCard, number>>
  prerequisites: CivCard[]
}

export const CIV_CARDS: Record<CivCard, TCivCard> = {
  [CivCard.Agriculture]: {
    name: 'Agriculture',
    categories: [CardCategory.Crafts],
    cost: 110,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10
    },
    prerequisites: []
  },
  [CivCard.Architecture]: {
    name: 'Architecture',
    categories: [CardCategory.Arts],
    cost: 120,
    credits: {
      [CivCard.Mathematics]: 5,
      [CivCard.DramaAndPoetry]: 5,
      [CivCard.Music]: 5,
      [CivCard.Literacy]: 5,
      [CivCard.Mysticism]: 5
    },
    prerequisites: []
  },
  [CivCard.Astronomy]: {
    name: 'Astronomy',
    categories: [CardCategory.Sciences],
    cost: 80,
    credits: {
      [CivCard.Engineering]: 20,
      [CivCard.Coinage]: 20,
      [CivCard.Medicine]: 20,
      [CivCard.Mathematics]: 20
    },
    prerequisites: []
  },
  [CivCard.ClothMaking]: {
    name: 'Cloth Making',
    categories: [CardCategory.Crafts],
    cost: 45,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10
    },
    prerequisites: []
  },
  [CivCard.Coinage]: {
    name: 'Coinage',
    categories: [CardCategory.Sciences],
    cost: 110,
    credits: {
      [CivCard.Engineering]: 20,
      [CivCard.Astronomy]: 20,
      [CivCard.Medicine]: 20,
      [CivCard.Mathematics]: 20
    },
    prerequisites: []
  },
  [CivCard.Deism]: {
    name: 'Deism',
    categories: [CardCategory.Religion],
    cost: 80,
    credits: {
      [CivCard.Mysticism]: 15
    },
    prerequisites: []
  },
  [CivCard.Democracy]: {
    name: 'Democracy',
    categories: [CardCategory.Civics],
    cost: 200,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10,
      [CivCard.DramaAndPoetry]: 10,
      [CivCard.Music]: 10,
      [CivCard.Architecture]: 10,
      [CivCard.Literacy]: 25
    },
    prerequisites: [CivCard.Law]
  },
  [CivCard.DramaAndPoetry]: {
    name: 'Drama and Poetry',
    categories: [CardCategory.Arts],
    cost: 60,
    credits: {
      [CivCard.Mathematics]: 5,
      [CivCard.Architecture]: 5,
      [CivCard.Music]: 5,
      [CivCard.Literacy]: 5,
      [CivCard.Mysticism]: 5
    },
    prerequisites: []
  },
  [CivCard.Engineering]: {
    name: 'Engineering',
    categories: [CardCategory.Crafts, CardCategory.Sciences],
    cost: 140,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Astronomy]: 20,
      [CivCard.Coinage]: 20,
      [CivCard.Medicine]: 20,
      [CivCard.Mathematics]: 20
    },
    prerequisites: []
  },
  [CivCard.Enlightenment]: {
    name: 'Enlightenment',
    categories: [CardCategory.Religion],
    cost: 150,
    credits: {
      [CivCard.Mathematics]: 10,
      [CivCard.DramaAndPoetry]: 10,
      [CivCard.Music]: 10,
      [CivCard.Architecture]: 10,
      [CivCard.Literacy]: 10,
      [CivCard.Mysticism]: 15,
      [CivCard.Deism]: 15
    },
    prerequisites: []
  },
  [CivCard.Law]: {
    name: 'Law',
    categories: [CardCategory.Civics],
    cost: 170,
    credits: {
      [CivCard.Mathematics]: 5,
      [CivCard.DramaAndPoetry]: 5,
      [CivCard.Music]: 5,
      [CivCard.Architecture]: 15,
      [CivCard.Literacy]: 25
    },
    prerequisites: []
  },
  [CivCard.Literacy]: {
    name: 'Literacy',
    categories: [CardCategory.Arts, CardCategory.Civics],
    cost: 110,
    credits: {
      [CivCard.Mathematics]: 5,
      [CivCard.DramaAndPoetry]: 20,
      [CivCard.Music]: 5,
      [CivCard.Architecture]: 5,
      [CivCard.Mysticism]: 5
    },
    prerequisites: []
  },
  [CivCard.Mathematics]: {
    name: 'Mathematics',
    categories: [CardCategory.Sciences, CardCategory.Arts],
    cost: 230,
    credits: {
      [CivCard.Engineering]: 20,
      [CivCard.Astronomy]: 20,
      [CivCard.Coinage]: 20,
      [CivCard.Medicine]: 20,
      [CivCard.DramaAndPoetry]: 5,
      [CivCard.Music]: 20,
      [CivCard.Architecture]: 5,
      [CivCard.Literacy]: 5,
      [CivCard.Mysticism]: 5
    },
    prerequisites: []
  },
  [CivCard.Medicine]: {
    name: 'Medicine',
    categories: [CardCategory.Sciences],
    cost: 140,
    credits: {
      [CivCard.Engineering]: 20,
      [CivCard.Coinage]: 20,
      [CivCard.Astronomy]: 20,
      [CivCard.Mathematics]: 20
    },
    prerequisites: []
  },
  [CivCard.Metalworking]: {
    name: 'Metalworking',
    categories: [CardCategory.Crafts],
    cost: 80,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10
    },
    prerequisites: []
  },
  [CivCard.Military]: {
    name: 'Military',
    categories: [CardCategory.Civics],
    cost: 180,
    credits: {
      [CivCard.Metalworking]: 20
    },
    prerequisites: []
  },
  [CivCard.Mining]: {
    name: 'Mining',
    categories: [CardCategory.Crafts],
    cost: 180,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Engineering]: 10
    },
    prerequisites: [CivCard.Engineering]
  },
  [CivCard.Monotheism]: {
    name: 'Monotheism',
    categories: [CardCategory.Religion],
    cost: 220,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10,
      [CivCard.Mysticism]: 15,
      [CivCard.Deism]: 15,
      [CivCard.Enlightenment]: 15
    },
    prerequisites: [CivCard.Enlightenment]
  },
  [CivCard.Music]: {
    name: 'Music',
    categories: [CardCategory.Arts],
    cost: 60,
    credits: {
      [CivCard.Mathematics]: 5,
      [CivCard.DramaAndPoetry]: 5,
      [CivCard.Architecture]: 5,
      [CivCard.Literacy]: 5,
      [CivCard.Mysticism]: 5
    },
    prerequisites: []
  },
  [CivCard.Mysticism]: {
    name: 'Mysticism',
    categories: [CardCategory.Religion, CardCategory.Arts],
    cost: 50,
    credits: {
      [CivCard.Mathematics]: 5,
      [CivCard.DramaAndPoetry]: 5,
      [CivCard.Architecture]: 5,
      [CivCard.Literacy]: 5,
      [CivCard.Music]: 5
    },
    prerequisites: []
  },
  [CivCard.Philosophy]: {
    name: 'Philosophy',
    categories: [CardCategory.Civics],
    cost: 240,
    credits: {
      [CivCard.Engineering]: 20,
      [CivCard.Coinage]: 20,
      [CivCard.Astronomy]: 20,
      [CivCard.Medicine]: 20,
      [CivCard.Mathematics]: 25,
      [CivCard.Music]: 20,
      [CivCard.Literacy]: 25
    },
    prerequisites: [CivCard.Law]
  },
  [CivCard.Pottery]: {
    name: 'Pottery',
    categories: [CardCategory.Crafts],
    cost: 45,
    credits: {
      [CivCard.Agriculture]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Roadbuilding]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10
    },
    prerequisites: []
  },
  [CivCard.Roadbuilding]: {
    name: 'Roadbuilding',
    categories: [CardCategory.Crafts],
    cost: 140,
    credits: {
      [CivCard.Pottery]: 10,
      [CivCard.ClothMaking]: 10,
      [CivCard.Metalworking]: 10,
      [CivCard.Agriculture]: 10,
      [CivCard.Mining]: 10,
      [CivCard.Engineering]: 10
    },
    prerequisites: [CivCard.Engineering]
  },
  [CivCard.Theology]: {
    name: 'Theology',
    categories: [CardCategory.Religion],
    cost: 250,
    credits: {
      [CivCard.Engineering]: 20,
      [CivCard.Astronomy]: 20,
      [CivCard.Coinage]: 20,
      [CivCard.Medicine]: 20,
      [CivCard.Mathematics]: 25,
      [CivCard.Mysticism]: 15,
      [CivCard.Deism]: 15,
      [CivCard.Enlightenment]: 15
    },
    prerequisites: [CivCard.Enlightenment]
  }
}
