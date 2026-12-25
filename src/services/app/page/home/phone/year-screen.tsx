'use client'

import { useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { dayNumber, lastMonths, lineOn, shiftDay, shortDay, siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useDiary } from '@/services/app/state/diary'
import styles from './phone.module.css'

const { app: copy } = siteCopy
const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -30, ArrowDown: 30 }

/** 열두 달. 쓴 날은 실 한 땀, 빈 날은 바늘구멍이다. 짚은 날의 한 줄이 위에 나온다. */
export function YearScreen({ today }: { today: string }) {
  const { demo } = useContent()
  const { written } = useDiary((state) => ({ written: state.written }))
  const [picked, setPicked] = useState(today)
  const months = useMemo(() => lastMonths(today), [today])
  const first = months[0].days[0]
  const line = lineOn(picked, today, written, demo.lines)
  const said = line ?? (picked === today ? '아직 안 썼어요' : copy.blank)

  const pick = (date: string) => setPicked(date > today ? today : date < first ? first : date)
  function point(event: PointerEvent<HTMLDivElement>) {
    if (event.type === 'pointermove' && !event.buttons) return
    const target = document.elementFromPoint(event.clientX, event.clientY)
    const date = target instanceof HTMLElement ? target.dataset.day : undefined
    if (date) pick(date)
  }
  function press(event: KeyboardEvent) {
    const step = STEPS[event.key]
    if (!step) return
    event.preventDefault()
    pick(shiftDay(picked, step))
  }
  return (
    <div className={styles.year}>
      <div className={styles.picked}>
        <span>{shortDay(picked)}</span>
        <p data-blank={!line}>{said}</p>
      </div>
      <div
        className={styles.months}
        role="slider"
        tabIndex={0}
        aria-label="날짜 고르기"
        aria-valuemin={0}
        aria-valuemax={dayNumber(today) - dayNumber(first)}
        aria-valuenow={dayNumber(picked) - dayNumber(first)}
        aria-valuetext={`${shortDay(picked)}, ${said}`}
        onPointerDown={point}
        onPointerMove={point}
        onKeyDown={press}
      >
        {months.map(({ month, days }) => (
          <div key={days[0]}>
            <span>{month}월</span>
            {days.map((date) => (
              <i
                key={date}
                data-day={date}
                data-sewn={lineOn(date, today, written, demo.lines) !== null}
                data-today={date === today}
                data-picked={date === picked}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
