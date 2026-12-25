'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Textarea } from '@/lib/components/ui/textarea'
import { LINE_LIMIT, lineLastYear, siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useDiary } from '@/services/app/state/diary'
import styles from './phone.module.css'
import { Thread } from './thread'

const { app: copy } = siteCopy

/** 오늘 한 줄. 넣은 뒤에는 쓴 글이 보이고, 고치거나 지울 수 있다. */
export function TodayScreen({
  today,
  onStart,
  onSave,
  onWeek,
}: {
  today: string
  onStart(): void
  onSave(): void
  onWeek(): void
}) {
  const { demo } = useContent()
  const diary = useDiary((state) => ({ written: state.written, actions: state.actions }))
  const { written } = diary
  const line = written[today]
  const [draft, setDraft] = useState<string | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const isWriting = draft !== null || !line
  const text = draft ?? ''
  const before = lineLastYear(today, written, demo.lines)
  const ago = (
    <div className={styles.ago}>
      <span>{copy.ago}</span>
      <p>{before}</p>
    </div>
  )

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!text.trim()) {
      form.current?.querySelector('textarea')?.focus({ preventScroll: true })
      return
    }
    form.current?.querySelector('textarea')?.blur()
    diary.actions.write(today, text)
    setDraft(null)
    onSave()
  }

  if (!isWriting)
    return (
      <div className={styles.today}>
        <p className={styles.question} role="status">
          {copy.saved}
        </p>
        <p className={styles.line}>{line}</p>
        <Thread key={line} total={LINE_LIMIT} sewn={LINE_LIMIT} className={styles.sewing} />
        <div className={styles.actions}>
          <Button variant="plain" size="none" onClick={() => setDraft(line)}>
            고치기
          </Button>
          <Button variant="plain" size="none" onClick={() => diary.actions.erase(today)}>
            지우기
          </Button>
        </div>
        <Button variant="plain" size="none" className={styles.save} onClick={onWeek}>
          {copy.tabs.week}에서 보기
        </Button>
        {ago}
      </div>
    )
  return (
    <form ref={form} className={styles.today} noValidate onSubmit={submit}>
      <label className={styles.question} htmlFor="today-line">
        {demo.question}
      </label>
      <Textarea
        bare
        id="today-line"
        rows={3}
        value={text}
        maxLength={LINE_LIMIT}
        placeholder={demo.placeholder}
        enterKeyHint="done"
        autoComplete="off"
        className={styles.line}
        onFocus={onStart}
        onChange={(event) => setDraft(event.target.value.replace(/\n/g, ' '))}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
          event.preventDefault()
          form.current?.requestSubmit()
        }}
      />
      <Thread total={LINE_LIMIT} sewn={text.length} />
      <p className={styles.count}>
        <span className="sr-only">쓴 글자</span> {text.length} / {LINE_LIMIT}
      </p>
      <Button
        type="submit"
        variant="plain"
        size="none"
        className={styles.save}
        // 아이폰은 단추를 누르는 순간 자판이 내려가 화면이 밀리고 누른 것이 사라진다. 넣을 때까지 자판을 둔다.
        onMouseDown={(event) => event.preventDefault()}
      >
        {copy.save}
      </Button>
      {ago}
    </form>
  )
}
