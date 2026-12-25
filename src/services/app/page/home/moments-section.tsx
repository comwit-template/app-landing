'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Picture, useContent } from '@/services/app/_components'
import styles from './sections.module.css'

/** 아침부터 밤까지 쓰는 때. 사진 아래로 실 한 가닥이 이어지고 옆으로 넘긴다. */
export function MomentsSection() {
  const { moments } = useContent()
  const strip = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const read = () => {
    const list = strip.current
    if (!list) return
    setEdge({
      start: list.scrollLeft < 8,
      end: list.scrollLeft + list.clientWidth > list.scrollWidth - 8,
    })
  }
  useEffect(() => {
    read()
    addEventListener('resize', read)
    return () => removeEventListener('resize', read)
  }, [])
  const move = (way: 1 | -1) => {
    const list = strip.current
    const card = list?.firstElementChild
    if (list && card) list.scrollBy({ left: way * card.clientWidth * 2, behavior: 'smooth' })
  }
  return (
    <div className={styles.moments}>
      <div className={styles.head}>
        <h2 className={styles.title}>{moments.title}</h2>
        {edge.start && edge.end ? null : (
          <div className={styles.arrows}>
            <Button variant="plain" size="none" aria-label="앞 장면" disabled={edge.start} onClick={() => move(-1)}>
              <ArrowLeftIcon />
            </Button>
            <Button variant="plain" size="none" aria-label="다음 장면" disabled={edge.end} onClick={() => move(1)}>
              <ArrowRightIcon />
            </Button>
          </div>
        )}
      </div>
      <ul ref={strip} className={styles.strip} onScroll={read}>
        {moments.items.map((item) => (
          <li key={item.time + item.place}>
            <div className={styles.moment}>
              <Picture photo={item.photo} alt="" sizes="(min-width: 1024px) 26vw, 74vw" />
            </div>
            <p className={styles.time}>
              <time>{item.time}</time>
              <span>{item.place}</span>
            </p>
            <p className={styles.said}>{item.line}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
