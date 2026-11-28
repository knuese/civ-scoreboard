import './index.css'
import styles from './App.module.css'
import { createSignal, Match, Show, Switch } from 'solid-js'
import {
  TbOutlineArrowsMaximize,
  TbOutlineArrowsMinimize
} from 'solid-icons/tb'
import { Scoreboard } from './components/scoreboard/Scoreboard.tsx'
import { TradeTimer } from './components/trade/TradeTimer.tsx'

enum Tab {
  Scores,
  Trade
}

export default function App() {
  const [open, setOpen] = createSignal(true)
  const [tab, setTab] = createSignal(Tab.Scores)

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
        </div>
      </Show>
    </div>
  )
}
