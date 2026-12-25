'use client'

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

export const screens = ['today', 'week', 'year'] as const
export type ScreenName = (typeof screens)[number]

/** 화면 높이를 1로 볼 때 내린 거리. 휴대폰이 다 올라오는 곳과 화면마다 멈추는 곳. stage.module.css 의 높이와 맞춘다. */
export const LENGTH = 4.3
const RISEN = 0.85
const STOPS = { today: 0.95, week: 1.85, year: 2.75 }
/** 글을 쓰는 동안에는 자판이 올라와 화면이 밀려도 다른 화면으로 넘어가지 않는다. */
const isWriting = () => document.activeElement?.tagName === 'TEXTAREA'

/**
 * 내린 거리로 휴대폰 높이(`--rise`)와 휴대폰 속 화면을 정한다.
 * 움직임을 줄인 설정에서는 처음부터 다 올라와 있고, 화면은 눌러서만 바꾼다.
 */
export function useBeat(stage: RefObject<HTMLElement | null>) {
  const [screen, setScreen] = useState<ScreenName>('today')
  const [isOut, setOut] = useState(false)
  /** 조금이라도 내려 주머니가 움직이기 시작했는지. 첫 화면 글이 상표와 겹치기 전에 비켜 준다. */
  const [isMoving, setMoving] = useState(false)
  const [isCalm, setCalm] = useState(false)
  const shown = useRef(screen)

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const read = () => {
      frame = 0
      setCalm(calm.matches)
      if (calm.matches) {
        setOut(false)
        setMoving(false)
        element.style.removeProperty('--rise')
        return
      }
      const box = element.getBoundingClientRect()
      const at = -box.top / (box.height / LENGTH)
      const linear = Math.min(1, Math.max(0, at / RISEN))
      element.style.setProperty('--rise', String(linear * linear * (3 - 2 * linear)))
      setOut(linear > 0.62)
      setMoving(linear > 0.14)
      if (isWriting()) return
      const next = at < (STOPS.today + STOPS.week) / 2 ? 'today' : at < (STOPS.week + STOPS.year) / 2 ? 'week' : 'year'
      // 위나 아래로 완전히 지나간 뒤에는 마지막 화면을 둔다.
      if (next !== shown.current) setScreen((shown.current = next))
    }
    const plan = () => {
      frame ||= requestAnimationFrame(read)
    }
    read()
    addEventListener('scroll', plan, { passive: true })
    addEventListener('resize', plan)
    calm.addEventListener('change', plan)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', plan)
      removeEventListener('resize', plan)
      calm.removeEventListener('change', plan)
    }
  }, [stage])

  /** 휴대폰 속 탭을 누르면 그 화면이 나오는 곳까지 내린다. */
  const goTo = useCallback(
    (name: ScreenName) => {
      const element = stage.current
      if (!element) return
      if (isCalm) {
        setScreen((shown.current = name))
        return
      }
      const { top, height } = element.getBoundingClientRect()
      scrollTo({ top: scrollY + top + (height / LENGTH) * STOPS[name], behavior: 'smooth' })
    },
    [stage, isCalm],
  )
  return { screen, isOut, isMoving, isCalm, goTo }
}
