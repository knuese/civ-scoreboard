import { FaSolidCaretDown, FaSolidCaretUp } from 'solid-icons/fa'
import { type Accessor, type Component, type Setter, Show } from 'solid-js'

import type { SortCol, SortDir } from './ScoreTable.tsx'

import styles from './ScoreTable.module.css'

interface HeaderProps {
  key: SortCol
  sortBy: Accessor<SortCol | undefined>
  setSortBy: Setter<SortCol | undefined>
  sortDir: Accessor<SortDir | undefined>
  setSortDir: Setter<SortDir | undefined>
}

export const Header: Component<HeaderProps> = (props) => {
  const onHeaderClick = () => {
    const cur = props.sortBy()

    if (cur !== props.key) {
      props.setSortBy(props.key)
      props.setSortDir('desc')
    } else if (props.sortDir() === 'desc') {
      props.setSortDir('asc')
    } else {
      props.setSortBy(undefined)
    }
  }

  return (
    <th onClick={onHeaderClick}>
      <div class={styles.sortHeader}>
        {props.key.toUpperCase()}
        <Show when={props.sortBy() === props.key}>
          {props.sortDir() === 'desc' ? (
            <FaSolidCaretDown />
          ) : (
            <FaSolidCaretUp />
          )}
        </Show>
      </div>
    </th>
  )
}
