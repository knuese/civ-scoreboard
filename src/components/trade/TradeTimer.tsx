import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { createSignal, Show } from 'solid-js'

import { ALARM } from './alarm.ts'

import styles from './TradeTimer.module.css'

dayjs.extend(duration)

export const TradeTimer = () => {
  const [active, setActive] = createSignal(false)
  const [paused, setPaused] = createSignal(false)
  const [timeStr, setTimeStr] = createSignal('5:00')
  const [timeRemaining, setTimeRemaining] = createSignal(0)
  const [curTimeout, setCurTimeout] = createSignal<number>()

  const advanceTimer = () => {
    const newTime = timeRemaining() - 1

    setTimeRemaining(newTime)

    if (newTime > 0) {
      setCurTimeout(setTimeout(advanceTimer, 1000))
    } else if (active()) {
      void ALARM.play()
    }
  }

  const start = () => {
    if (!timeRemaining()) {
      const [minutes, seconds] = timeStr().split(':').map(Number)
      const totalSeconds = dayjs
        .duration(`PT${minutes}M${seconds}S`)
        .asSeconds()

      if (isNaN(totalSeconds) || totalSeconds < 30 || totalSeconds > 600) {
        alert('Time must be between 0:30 and 10:00')
        setTimeStr('5:00')
        return
      }

      setTimeRemaining(totalSeconds)
    }

    setActive(true)
    setPaused(false)

    setTimeout(advanceTimer, 1000)
  }

  const pause = () => {
    clearTimeout(curTimeout())
    setPaused(true)
  }

  const reset = () => {
    clearTimeout(curTimeout())
    setActive(false)
    setPaused(false)
    setTimeStr('5:00')
    setTimeRemaining(0)
  }

  return (
    <div class={`tab-content ${styles.tradeTimer}`}>
      <div class={styles.description}>
        <h2>Trade Timer</h2>
        <Show when={!active()}>
          <span>Enter an amount of time between 0:30 and 10:00.</span>
        </Show>
      </div>
      <Show
        when={active()}
        fallback={
          <input
            class={styles.timerInput}
            type="text"
            id="duration"
            placeholder="00:00"
            maxlength="5"
            title="Duration (MM:SS)"
            required
            value={timeStr()}
            onInput={(e) => setTimeStr(e.currentTarget.value)}
          />
        }
      >
        <div class={styles.timer}>
          {dayjs.duration(timeRemaining(), 'seconds').format('m:ss')}
        </div>
      </Show>
      <div class={styles.buttons}>
        <Show
          when={active() && !paused()}
          fallback={<button onClick={start}>Start</button>}
        >
          <Show when={timeRemaining() > 0}>
            <button onClick={pause}>Pause</button>
          </Show>
        </Show>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
