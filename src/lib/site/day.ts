/**
 * 날짜는 언제나 `YYYY-MM-DD` 문자열이고 한국 시간이다.
 * 서버와 브라우저의 시간대가 달라도 같은 글자가 나오도록 Date 에는 UTC 로만 넣는다.
 */
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const
const DAY = 24 * 60 * 60 * 1000

const utc = (date: string) => new Date(`${date}T00:00:00Z`)
const text = (at: Date) => at.toISOString().slice(0, 10)

export function dayParts(date: string) {
  const at = utc(date)
  return {
    year: at.getUTCFullYear(),
    month: at.getUTCMonth() + 1,
    day: at.getUTCDate(),
    weekday: `${WEEKDAYS[at.getUTCDay()]}요일`,
  }
}

/** 예: 3월 2일 */
export function shortDay(date: string) {
  const { month, day } = dayParts(date)
  return `${month}월 ${day}일`
}

/** 예: 3월 2일 화요일 */
export const dayLabel = (date: string) => `${shortDay(date)} ${dayParts(date).weekday}`

/** 예: 2027년 3월 2일 */
export const fullDayLabel = (date: string) => `${dayParts(date).year}년 ${shortDay(date)}`

/** 오늘 날짜(한국). */
export function today(now = new Date()) {
  return text(new Date(now.getTime() + 9 * 60 * 60 * 1000))
}

export const shiftDay = (date: string, days: number) => text(new Date(utc(date).getTime() + days * DAY))

/** 지난해 같은 날. 2월 29일이면 2월 28일. */
export function lastYear(date: string) {
  const { year } = dayParts(date)
  return date.endsWith('-02-29') ? `${year - 1}-02-28` : `${year - 1}${date.slice(4)}`
}

/** 1970년부터 센 날. 견본 글을 날짜마다 다르게 고를 때 쓴다. */
export const dayNumber = (date: string) => utc(date).getTime() / DAY

/** 그날로 끝나는 이레. 그날이 맨 앞에 온다. */
export const lastWeek = (date: string) => Array.from({ length: 7 }, (_, index) => shiftDay(date, -index))

/** 그날이 든 달까지 열두 달. 달마다 1일부터 말일까지 들어 있다. */
export function lastMonths(date: string): { month: number; days: string[] }[] {
  const { year, month } = dayParts(date)
  return Array.from({ length: 12 }, (_, index) => {
    const first = new Date(Date.UTC(year, month - 12 + index, 1))
    const next = Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 1)
    const count = (next - first.getTime()) / DAY
    return {
      month: first.getUTCMonth() + 1,
      days: Array.from({ length: count }, (_, day) => text(new Date(first.getTime() + day * DAY))),
    }
  })
}
