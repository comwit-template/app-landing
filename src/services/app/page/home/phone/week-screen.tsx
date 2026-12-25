'use client'

import { Button } from '@/lib/components/ui/button'
import { dayParts, lastWeek, lineOn, siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useDiary } from '@/services/app/state/diary'
import styles from './phone.module.css'

const { app: copy } = siteCopy

/** 오늘부터 거꾸로 이레. 오늘 칸에 방금 쓴 글이 들어간다. */
export function WeekScreen({ today, onToday }: { today: string; onToday(): void }) {
  const { demo } = useContent()
  const { written } = useDiary((state) => ({ written: state.written }))
  return (
    <ol className={styles.week}>
      {lastWeek(today).map((date) => {
        const { day, weekday } = dayParts(date)
        const line = lineOn(date, today, written, demo.lines)
        return (
          <li key={date} data-today={date === today}>
            <span className={styles.weekday}>
              {weekday[0]}
              <small>{day}</small>
            </span>
            {line ? (
              <p>{line}</p>
            ) : date === today ? (
              <Button variant="plain" size="none" onClick={onToday}>
                오늘 한 줄 쓰기
              </Button>
            ) : (
              <p className={styles.blank}>{copy.blank}</p>
            )}
          </li>
        )
      })}
    </ol>
  )
}
