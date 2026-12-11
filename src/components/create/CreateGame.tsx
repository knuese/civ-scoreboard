import {
  type Component,
  createSignal,
  createStore,
  For,
  Match,
  type Setter,
  Switch
} from 'solid-js'
import type { Game } from '../../context/GameContext.tsx'

import styles from './CreateGame.module.css'
import type { NewTeam } from '../../types'
import { TeamEntry } from './TeamEntry.tsx'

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

  return (
    <div class={styles.createGame}>
      <Switch>
        <Match when={mode() === Mode.New}>
          <button
            disabled={teams.length === 8}
            onClick={() =>
              setTeams((prev) => prev.concat({ id: crypto.randomUUID() }))
            }
          >
            + Add Team
          </button>
          <div class={styles.teams}>
            <For each={teams} keyed={(t) => t.id}>
              {(t) => (
                <TeamEntry
                  team={t}
                  teams={teams}
                  onChange={updateTeam}
                  onRemove={(id: string) =>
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
          <span style={{ 'font-size': '24px' }}>
            Create a{' '}
            <span class={styles.clickText} onClick={() => setMode(Mode.New)}>
              new game
            </span>{' '}
            or{' '}
            <span class={styles.clickText} onClick={() => setMode(Mode.Load)}>
              load
            </span>{' '}
            an existing one.
          </span>
        </Match>
      </Switch>
    </div>
  )
}
