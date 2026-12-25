import { dayNumber, lastYear } from './day'

/** 손님이 쓴 글. 날짜마다 한 줄이고 브라우저에만 있다. */
export type Diary = Record<string, string>

/** 견본에서 비워 두는 날. 열흘에 하루쯤이고 규칙적으로 보이지 않게 섞는다. */
const isBlank = (number: number) => Math.imul(number, 2654435761) >>> 0 < 0xffffffff / 10

/**
 * 그날의 한 줄. 손님이 쓴 글이 먼저고, 지난날은 견본 글로 채운다.
 * 오늘과 앞날은 쓰기 전까지 비어 있다.
 */
export function lineOn(date: string, today: string, written: Diary, lines: string[]): string | null {
  if (written[date]) return written[date]
  if (date >= today) return null
  const number = dayNumber(date)
  return isBlank(number) ? null : lines[number % lines.length]
}

/** 지난해 오늘의 한 줄. 견본 글은 이번 주에 나온 글과 겹치지 않게 반 바퀴 떨어진 것을 고른다. */
export function lineLastYear(today: string, written: Diary, lines: string[]): string {
  const date = lastYear(today)
  return written[date] ?? lines[(dayNumber(date) + Math.floor(lines.length / 2)) % lines.length]
}
