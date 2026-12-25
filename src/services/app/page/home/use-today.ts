'use client'

import { useEffect, useState } from 'react'
import { today } from '@/lib/site'

/** 화면을 켜 둔 채 자정을 넘기거나 다음 날 다시 열면 날짜를 바꾼다. */
export function useToday(initial: string) {
  const [day, setDay] = useState(initial)
  useEffect(() => {
    const check = () => setDay(today())
    check()
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [])
  return day
}
