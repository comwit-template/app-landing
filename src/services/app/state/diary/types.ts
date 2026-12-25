import type { Diary } from '@/lib/site'

export type DiaryState = {
  /** 손님이 써 본 글. 서버로 보내지 않고 이 브라우저에만 둔다. */
  written: Diary
  isReady: boolean
}
export type DiaryActions = {
  /** 전에 써 둔 글을 찾는다. */
  open(): void
  write(date: string, line: string): void
  erase(date: string): void
}
