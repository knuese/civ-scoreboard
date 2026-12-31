import {
  type Component,
  createSignal,
  createStore,
  For,
  Match,
  type Setter,
  Switch
} from 'solid-js'

import type { Game } from '../../context'
import type { NewTeam, Team } from '../../types'
import { TeamEntry } from './TeamEntry.tsx'

import styles from './CreateGame.module.css'

interface CreateGameProps {
  setGame: Setter<Game | null>
}

enum Mode {
  New,
  Load
}

export const CreateGame: Component<CreateGameProps> = (props) => {
  const [mode, setMode] = createSignal<Mode>()
  const [teams, setTeams] = createStore<NewTeam[]>([])

  const updateTeam = (args: NewTeam) => {
    const index = teams.findIndex((tm) => tm.id === args.id)

    setTeams((prev) =>
      prev.map((tm, i) => (i === index ? { ...tm, ...args } : tm))
    )
  }

  const canStart = () => {
    const validNumTeams = teams.length > 2 && teams.length < 9
    const allTeamsReady = teams.every((tm) => !!tm.nation && !!tm.playerName)

    return validNumTeams && allTeamsReady
  }

  const startGame = () => {
    if (teams.every((tm): tm is Team => !!tm.nation && !!tm.playerName)) {
      props.setGame(() =>
        Object.fromEntries(
          teams.map((tm) => [
            tm.id,
            { ...tm, score: { population: 0, cities: 0, cards: [], ast: 0 } }
          ])
        )
      )
    }
  }

  return (
    <div class={styles.createGame}>
      <Switch>
        <Match when={mode() === Mode.New}>
          <p class="highlighted">
            Add between three and eight teams. All teams must have a selected
            nation and player name to begin.
          </p>
          <div class={styles.buttons}>
            <button
              disabled={teams.length === 8}
              onClick={() =>
                setTeams((prev) => prev.concat({ id: crypto.randomUUID() }))
              }
            >
              + Add Team
            </button>
            <button disabled={!canStart()} onClick={startGame}>
              Start Game
            </button>
          </div>
          <div class={styles.teams}>
            <For each={teams} keyed={(t) => t.id}>
              {(t) => (
                <TeamEntry
                  team={t}
                  teams={teams}
                  onChange={updateTeam}
                  onRemove={(id) =>
                    setTeams((prev) => prev.filter((tm) => tm.id !== id))
                  }
                />
              )}
            </For>
          </div>
        </Match>
        <Match when={mode() === Mode.Load}>
          <p>Load File</p>
        </Match>
        <Match when={!mode()}>
          <div
            class="highlighted"
            style={{ 'font-size': '24px', 'margin-top': '100px' }}
          >
            Create a{' '}
            <span class={styles.clickText} onClick={() => setMode(Mode.New)}>
              new game
            </span>{' '}
            or{' '}
            <span class={styles.clickText} onClick={() => setMode(Mode.Load)}>
              load
            </span>{' '}
            an existing one.
          </div>
        </Match>
      </Switch>
    </div>
  )
}
