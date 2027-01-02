import { type Game } from '../context'

export const saveGame = (game: Game) => {
  const a = document.createElement('a')
  const file = new Blob([JSON.stringify(game)], { type: 'application/json' })
  a.href = URL.createObjectURL(file)
  a.download = 'civ.json'
  a.click()

  document.removeChild(a)
}
