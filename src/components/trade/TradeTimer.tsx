import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { createSignal, Show } from 'solid-js'

import styles from './TradeTimer.module.css'
import { alarm } from './alarm.ts'

dayjs.extend(duration)

export const TradeTimer = () => {
  const [active, setActive] = createSignal(false)
  const [totalTime, setTotalTime] = createSignal('5:00')
  const [timeRemaining, setTimeRemaining] = createSignal(0)

  const advanceTimer = () => {
    let newTime!: number

    setTimeRemaining((prev) => {
      newTime = prev - 1
      return newTime
    })

    if (newTime > 0) {
      return setTimeout(advanceTimer, 1000)
    } else {
      void alarm()
    }

    return null
  }

  const start = () => {
    setActive(true)

    const [minutes, seconds] = totalTime().split(':').map(Number)
    const totalSeconds = dayjs.duration(`PT${minutes}M${seconds}S`).asSeconds()

    setTimeRemaining(totalSeconds)
    setTimeout(advanceTimer, 1000)
  }

  const reset = () => {
    setActive(false)
    setTotalTime('5:00')
    setTimeRemaining(0)
  }

  return (
    <div class={`tab-content ${styles.tradeTimer}`}>
      <h2>Trade Timer</h2>
      <Show
        when={active()}
        fallback={
          <input
            class={styles.timerInput}
            type="text"
            id="duration"
            placeholder="00:00"
            maxlength="5"
            pattern="[0-5][0-9]:[0-5][0-9]"
            title="Duration (MM:SS)"
            required
            value={totalTime()}
            onInput={(e) => setTotalTime(e.currentTarget.value)}
          />
        }
      >
        <div class={styles.timer}>
          {dayjs.duration(timeRemaining(), 'seconds').format('m:ss')}
        </div>
      </Show>
      <div class={styles.buttons}>
        <Show when={active()} fallback={<button onClick={start}>Start</button>}>
          <button>Pause</button>
        </Show>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
