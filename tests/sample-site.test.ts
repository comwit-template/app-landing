import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { rimPath } from '@/lib/components/pocket'
import { sampleData } from '@/lib/sample-site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'
import {
  dayLabel,
  isOn,
  lastMonths,
  lastWeek,
  lineLastYear,
  lineOn,
  openStores,
  shiftDay,
  signupSchema,
  siteContentSchema,
  siteCopy,
  today,
} from '@/lib/site'
import { samplePhotos } from '../scripts/seed/site'

const { content } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const files = Object.values(samplePhotos())
  expect(files.length).toBeGreaterThan(0)
  for (const file of files) {
    expect(existsSync(file), file).toBe(true)
    if (file.includes('/site/')) expect(existsSync(file.replace('.webp', '-s.webp')), file).toBe(true)
  }
  expect(content.notify.until <= content.launch.date).toBe(true)
  expect(content.notify.deleteAfter >= content.launch.date).toBe(true)
})

it('세팅 프롬프트가 어디서나 같은 글이고, 채울 빈칸이 줄마다 하나씩 있다', () => {
  // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
  for (const file of ['README.md', 'AGENTS.md'])
    expect(readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, ''), file).toContain(SETUP_PROMPT)
  // 작업 화면의 입력칸에 그대로 들어간다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':')).length
  expect(blanks).toBeGreaterThanOrEqual(5)
  expect(blanks).toBeLessThanOrEqual(8)
})

it('구간은 모두 이름이 있고, 끄거나 순서를 바꿀 수 있지만 빠지거나 겹칠 수는 없다', () => {
  for (const { kind } of content.sections) expect(siteCopy.sections[kind]).toBeTruthy()
  const turned = content.sections.toReversed().map((item) => ({ ...item, on: item.kind !== 'seasons' }))
  const parsed = siteContentSchema.parse({ ...content, sections: turned })
  expect(isOn(parsed, 'seasons')).toBe(false)
  expect(isOn(parsed, 'notify')).toBe(true)
  const [first, ...rest] = content.sections
  expect(siteContentSchema.safeParse({ ...content, sections: rest }).success).toBe(false)
  expect(
    siteContentSchema.safeParse({ ...content, sections: [first, first, ...rest.slice(1)] }).success,
  ).toBe(false)
})

it('스토어 단추는 진짜 스토어 주소를 넣은 뒤에만 나온다', () => {
  const launch = (ios: string) => ({
    ...content,
    launch: { ...content.launch, ios: { url: ios, badge: null } },
  })
  expect(openStores(siteContentSchema.parse(launch('')))).not.toContain('ios')
  expect(openStores(siteContentSchema.parse(launch('https://apps.apple.com/kr/app/id1')))).toContain('ios')
  for (const wrong of ['https://example.com/app', 'https://apps.apple.com.example.com/', 'javascript:alert(1)'])
    expect(siteContentSchema.safeParse(launch(wrong)).success, wrong).toBe(false)
})

it('한국 날짜로 이레와 열두 달을 센다', () => {
  expect(dayLabel('2027-03-02')).toBe('3월 2일 화요일')
  // 한국 자정을 넘기면 다음 날이다.
  expect(today(new Date('2027-03-01T14:59:59Z'))).toBe('2027-03-01')
  expect(today(new Date('2027-03-01T15:00:00Z'))).toBe('2027-03-02')
  expect(shiftDay('2028-03-01', -1)).toBe('2028-02-29')
  expect(lastWeek('2027-01-03')).toEqual([
    '2027-01-03', '2027-01-02', '2027-01-01', '2026-12-31', '2026-12-30', '2026-12-29', '2026-12-28',
  ])
  const months = lastMonths('2028-02-10')
  expect(months.map(({ month }) => month)).toEqual([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2])
  expect(months[0].days[0]).toBe('2027-03-01')
  expect(months.at(-1)!.days.at(-1)).toBe('2028-02-29')
  expect(months.flatMap(({ days }) => days)).toHaveLength(366)
})

it('쓴 글이 그날 칸에 들어가고, 오늘과 앞날은 쓰기 전까지 비어 있다', () => {
  const { lines } = content.demo
  const day = '2027-01-10'
  expect(lineOn(day, day, {}, lines)).toBeNull()
  expect(lineOn('2027-01-11', day, {}, lines)).toBeNull()
  expect(lineOn(day, day, { [day]: '써 본 글' }, lines)).toBe('써 본 글')
  // 다음 날이 되어도 어제 칸에 그대로 있다.
  expect(lineOn(day, '2027-01-11', { [day]: '써 본 글' }, lines)).toBe('써 본 글')
  const year = lastMonths(day).flatMap(({ days }) => days).filter((date) => date < day)
  const blank = year.filter((date) => lineOn(date, day, {}, lines) === null).length
  expect(blank).toBeGreaterThan(10)
  expect(blank).toBeLessThan(80)
  // 한 주 안에서는 같은 글이 되풀이되지 않는다.
  const week = lastWeek(day).flatMap((date) => lineOn(date, day, {}, lines) ?? [])
  expect(new Set(week).size).toBe(week.length)
  expect(week).not.toContain(lineLastYear(day, {}, lines))
  expect(lineLastYear(day, { '2026-01-10': '작년 글' }, lines)).toBe('작년 글')
  expect(lineLastYear('2028-02-29', { '2027-02-28': '작년 글' }, lines)).toBe('작년 글')
})

it('주머니 앞면은 입구의 세 높이를 지나고 아래를 모두 덮는다', () => {
  const path = rimPath({ rim: [60, 64, 62], left: 20, right: 80 })
  for (const point of ['0% 60%', '20.00% 60.00%', '50.00% 64.00%', '80.00% 62.00%', '100% 62%', '100% 100%', '0% 100%'])
    expect(path).toContain(point)
})

it('출시 알림은 필수 동의와 광고 수신 동의를 따로 받는다', () => {
  const base = { email: 'Kim@Example.com', device: 'ios', marketing: false, agreed: true }
  expect(signupSchema.parse(base).email).toBe('kim@example.com')
  expect(signupSchema.safeParse({ ...base, agreed: false }).success).toBe(false)
  for (const wrong of [{ email: 'kim' }, { email: ' ' }, { device: undefined }])
    expect(signupSchema.safeParse({ ...base, ...wrong }).success, JSON.stringify(wrong)).toBe(false)
})
