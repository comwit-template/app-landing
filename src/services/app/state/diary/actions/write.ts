import { action } from '@comwit/state'
import { z } from 'zod'
import { LINE_LIMIT, type Diary } from '@/lib/site'
import { diary } from '../model'
import type { DiaryActions } from '../types'

const KEY = 'site:diary'
const saved = z.record(z.iso.date(), z.string().min(1).max(LINE_LIMIT))

// 저장을 막은 브라우저나 미리보기 창에서도 화면에서는 써 볼 수 있어야 한다.
function keep(written: Diary) {
  try {
    if (Object.keys(written).length) localStorage.setItem(KEY, JSON.stringify(written))
    else localStorage.removeItem(KEY)
  } catch {}
}

export const writeActions = action<DiaryActions>(({ state }) => {
  class WriteActions {
    private model = state(diary)

    open() {
      if (this.model.isReady) return
      try {
        const found = saved.safeParse(JSON.parse(localStorage.getItem(KEY) ?? '{}'))
        if (found.success) this.model.written = found.data
      } catch {}
      this.model.isReady = true
    }

    write(date: string, line: string) {
      const text = line.replace(/\s+/g, ' ').trim().slice(0, LINE_LIMIT)
      if (!text) return
      this.model.written = { ...this.model.written, [date]: text }
      keep(this.model.written)
    }

    erase(date: string) {
      const { [date]: _erased, ...rest } = this.model.written
      this.model.written = rest
      keep(rest)
    }
  }
  return new WriteActions()
})
