import './index.css'
import { isEmptyObject } from 'es-toolkit'
import {
  TbOutlineArrowsMaximize,
  TbOutlineArrowsMinimize
} from 'solid-icons/tb'
import { VsSave } from 'solid-icons/vs'
import { createSignal, createStore, Match, Show, Switch } from 'solid-js'

import { CreateGame } from './components/create/CreateGame.tsx'
import { Scoreboard } from './components/scoreboard/Scoreboard.tsx'
import { TradeTimer } from './components/trade/TradeTimer.tsx'
import { type Game, GameContext } from './context'
import { saveGame } from './util/saveGame.ts'

import styles from './App.module.css'

enum Tab {
  Scores,
  Trade
}

export default function App() {
  const [open, setOpen] = createSignal(true)
  const [tab, setTab] = createSignal(Tab.Scores)
  const [game, setGame] = createStore<Game>({})

  return (
    <div class={styles.app}>
      <Show
        when={open()}
        fallback={
          <div class={styles.minimized} onClick={() => setOpen(true)}>
            <TbOutlineArrowsMaximize size={16} />
          </div>
        }
      >
        <div class={styles.appContainer}>
          <Show
            when={!isEmptyObject(game)}
            fallback={
              <>
                <h4 class={styles.title}>Advanced Civilization Scoreboard</h4>
                <CreateGame setGame={setGame} />
              </>
            }
          >
            <GameContext value={{ game, updateGame: setGame }}>
              <h4 class={styles.title}>
                Advanced Civilization Scoreboard{' '}
                <span
                  class={styles.save}
                  onClick={() => saveGame(game)}
                  title="Save"
                >
                  <VsSave size={20} />
                </span>
              </h4>
              <Show when={tab() === Tab.Scores}>
                <span class={styles.minimize} onClick={() => setOpen(false)}>
                  <TbOutlineArrowsMinimize size={16} />
                </span>
              </Show>
              <div class={styles.tabs}>
                <span
                  class={{ [styles.active]: tab() === Tab.Scores }}
                  onClick={() => setTab(Tab.Scores)}
                >
                  Scores
                </span>
                <span
                  class={{ [styles.active]: tab() === Tab.Trade }}
                  onClick={() => setTab(Tab.Trade)}
                >
                  Trade
                </span>
              </div>
              <Switch>
                <Match when={tab() === Tab.Scores}>
                  <Scoreboard />
                </Match>
                <Match when={tab() === Tab.Trade}>
                  <TradeTimer />
                </Match>
              </Switch>
            </GameContext>
          </Show>
        </div>
      </Show>
    </div>
  )
}
