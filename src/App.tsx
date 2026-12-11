import './index.css'
import styles from './App.module.css'
import { createSignal, Match, Show, Switch } from 'solid-js'
import {
  TbOutlineArrowsMaximize,
  TbOutlineArrowsMinimize
} from 'solid-icons/tb'
import { Scoreboard } from './components/scoreboard/Scoreboard.tsx'
import { TradeTimer } from './components/trade/TradeTimer.tsx'
import { type Game } from './context/GameContext.tsx'
import { CreateGame } from './components/create/CreateGame.tsx'

enum Tab {
  Scores,
  Trade
}

export default function App() {
  const [open, setOpen] = createSignal(true)
  const [tab, setTab] = createSignal(Tab.Scores)
  const [game, setGame] = createSignal<Game | null>(null)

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
          <h4 class={styles.title}>Advanced Civilization Scoreboard</h4>
          <Show when={game()} fallback={<CreateGame setGame={setGame} />}>
            <span class={styles.minimize} onClick={() => setOpen(false)}>
              <TbOutlineArrowsMinimize size={16} />
            </span>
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
          </Show>
        </div>
      </Show>
    </div>
  )
}
