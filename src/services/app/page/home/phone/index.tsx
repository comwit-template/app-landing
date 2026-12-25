'use client'

import { useRef, useState, type CSSProperties } from 'react'
import { Button } from '@/lib/components/ui/button'
import { dayParts, shortDay, siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { screens, type ScreenName } from '../stage/use-beat'
import styles from './phone.module.css'
import { TodayScreen } from './today-screen'
import { WeekScreen } from './week-screen'
import { YearScreen } from './year-screen'

const { app: copy } = siteCopy

/** 실제로 눌리는 앱 화면. 글자 크기는 휴대폰 폭을 따라간다. */
export function Phone({
  today,
  screen,
  isOut,
  onScreen,
}: {
  today: string
  screen: ScreenName
  /** 주머니에서 다 나왔는지. 나오기 전에는 어디를 눌러도 꺼내고 바로 쓸 수 있게 한다. */
  isOut: boolean
  onScreen(name: ScreenName): void
}) {
  const { hero } = useContent()
  const body = useRef<HTMLDivElement>(null)
  /** 글을 넣으면 휴대폰이 주머니로 살짝 들어갔다 나온다. */
  const [isTucked, setTucked] = useState(false)
  const { frame } = hero
  const screenStyle: CSSProperties | undefined = frame
    ? {
        inset: 'auto',
        left: `${frame.screen.x}%`,
        top: `${frame.screen.y}%`,
        width: `${frame.screen.width}%`,
        height: `${frame.screen.height}%`,
      }
    : undefined
  return (
    <div
      className={styles.phone}
      data-photo={frame !== null}
      data-tucked={isTucked}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setTucked(false)
      }}
    >
      <div ref={body} className={styles.screen} style={screenStyle}>
        <header className={styles.date}>
          <span>{dayParts(today).weekday}</span>
          <strong>{shortDay(today)}</strong>
        </header>
        <div className={styles.tabs} role="tablist" aria-label="휴대폰 화면">
          {screens.map((name) => (
            <Button
              key={name}
              variant="plain"
              size="none"
              role="tab"
              id={`tab-${name}`}
              aria-controls="phone-screen"
              aria-selected={screen === name}
              onClick={() => onScreen(name)}
            >
              {copy.tabs[name]}
            </Button>
          ))}
        </div>
        <div id="phone-screen" key={screen} role="tabpanel" aria-labelledby={`tab-${screen}`} className={styles.panel}>
          {screen === 'today' ? (
            <TodayScreen
              today={today}
              onStart={() => {
                if (!isOut) onScreen('today')
              }}
              onSave={() => setTucked(true)}
              onWeek={() => onScreen('week')}
            />
          ) : screen === 'week' ? (
            <WeekScreen today={today} onToday={() => onScreen('today')} />
          ) : (
            <YearScreen today={today} />
          )}
        </div>
      </div>
      {frame ? (
        <img src={frame.photo.url} width={frame.photo.width} height={frame.photo.height} alt="" draggable={false} className={styles.frame} />
      ) : (
        <i className={styles.lens} aria-hidden="true" />
      )}
      {isOut ? null : (
        <Button
          variant="plain"
          size="none"
          className={styles.cover}
          aria-label={copy.open}
          onClick={() => {
            // 휴대폰 자판은 누른 순간에 초점을 옮겨야 올라온다.
            body.current?.querySelector('textarea')?.focus({ preventScroll: true })
            onScreen('today')
          }}
        />
      )}
    </div>
  )
}
