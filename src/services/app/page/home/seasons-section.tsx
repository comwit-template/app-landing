'use client'

import { Picture, useContent } from '@/services/app/_components'
import styles from './sections.module.css'

/** 계절마다 주머니에서 나온 것. 사진 넷이 빈틈없이 붙는다. */
export function SeasonsSection() {
  const { seasons } = useContent()
  return (
    <div className={styles.seasons}>
      <div className={styles.seasonsHead}>
        <h2 className={styles.title}>{seasons.title}</h2>
        {seasons.body ? <p>{seasons.body}</p> : null}
      </div>
      <ul className={styles.four}>
        {seasons.items.map((item) => (
          <li key={item.month + item.line}>
            <div className={styles.season}>
              <Picture photo={item.photo} alt="" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <p>
              <span>{item.month}</span>
              {item.line}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
