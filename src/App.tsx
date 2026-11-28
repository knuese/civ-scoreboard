import './index.css'
import styles from './App.module.css'
import { createSignal, Show } from 'solid-js'
import {
  TbOutlineArrowsMaximize,
  TbOutlineArrowsMinimize
} from 'solid-icons/tb'

export default function App() {
  const [open, setOpen] = createSignal(true)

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
        </div>
      </Show>
    </div>
  )
}
