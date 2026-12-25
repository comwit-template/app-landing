'use client'

import { ArrowDownIcon, ArrowUpIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { TextField } from '@/lib/components/ui/text-field'
import { TimePicker } from '@/lib/components/ui/time-picker'
import { LINE_LIMIT, type SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'
import { LongText, TextInput } from './fields'

/** 순서를 바꾸고 빼는 목록. 칸은 `children` 이 그린다. */
function Items<T>({
  items,
  noun,
  onChange,
  children,
}: {
  items: T[]
  noun: string
  onChange(items: T[]): void
  children(item: T, change: (part: Partial<T>) => void): React.ReactNode
}) {
  function move(index: number, to: number) {
    const next = [...items]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <ol className="divide-y divide-border">
      {items.map((item, index) => (
        <li key={index} className="space-y-3 py-5 first:pt-0">
          {children(item, (part) =>
            onChange(items.map((other, i) => (i === index ? { ...other, ...part } : other))),
          )}
          <div className="flex">
            <Button variant="ghost" size="icon" className="size-11" aria-label={`${noun} ${index + 1} 위로`} disabled={index === 0} onClick={() => move(index, index - 1)}>
              <ArrowUpIcon />
            </Button>
            <Button variant="ghost" size="icon" className="size-11" aria-label={`${noun} ${index + 1} 아래로`} disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>
              <ArrowDownIcon />
            </Button>
            <Button variant="ghost" size="icon" className="ml-auto size-11" aria-label={`${noun} ${index + 1} 빼기`} onClick={() => onChange(items.filter((_, i) => i !== index))}>
              <Trash2Icon />
            </Button>
          </div>
        </li>
      ))}
    </ol>
  )
}

type Moment = SiteContent['moments']['items'][number]
type Season = SiteContent['seasons']['items'][number]
type Question = SiteContent['faq']['items'][number]
type Props<T> = { items: T[]; onChange(items: T[]): void }

export function MomentFields({ items, onChange }: Props<Moment>) {
  return (
    <>
      <Items items={items} noun="장면" onChange={onChange}>
        {(item, change) => (
          <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
            <PhotoField label={`${item.place || '장면'} 사진(4:5)`} image={item.photo} shape="tall" className="max-w-36" onChange={(photo) => change({ photo })} />
            <div className="grid content-start gap-4 sm:grid-cols-2">
              <TextField label="시간" required>
                <TimePicker value={item.time} onChange={(time) => change({ time })} />
              </TextField>
              <TextInput label="어디서" value={item.place} max={16} required onChange={(place) => change({ place })} />
              <TextInput label="그때 쓴 한 줄" value={item.line} max={LINE_LIMIT} required className="sm:col-span-2" onChange={(line) => change({ line })} />
            </div>
          </div>
        )}
      </Items>
      {items.length < 8 ? (
        <PhotoField
          label="새 장면 사진"
          image={null}
          shape="tall"
          className="max-w-36"
          onChange={(photo) => onChange([...items, { time: '09:00', place: '', line: '', photo }])}
        />
      ) : null}
    </>
  )
}

export function SeasonFields({ items, onChange }: Props<Season>) {
  return (
    <>
      <Items items={items} noun="계절" onChange={onChange}>
        {(item, change) => (
          <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
            <PhotoField label={`${item.month || '계절'} 사진(3:4)`} image={item.photo} shape="tall" className="max-w-36" onChange={(photo) => change({ photo })} />
            <div className="grid content-start gap-4">
              <TextInput label="때" value={item.month} max={8} required className="max-w-40" onChange={(month) => change({ month })} />
              <TextInput label="한 줄" value={item.line} max={LINE_LIMIT} required onChange={(line) => change({ line })} />
            </div>
          </div>
        )}
      </Items>
      {items.length < 4 ? (
        <PhotoField
          label="새 계절 사진"
          image={null}
          shape="tall"
          className="max-w-36"
          onChange={(photo) => onChange([...items, { month: '', line: '', photo }])}
        />
      ) : null}
    </>
  )
}

export function FaqFields({ items, onChange }: Props<Question>) {
  return (
    <>
      <Items items={items} noun="질문" onChange={onChange}>
        {(item, change) => (
          <>
            <TextInput label="질문" value={item.question} max={60} required onChange={(question) => change({ question })} />
            <LongText label="답" value={item.answer} max={300} rows={2} required onChange={(answer) => change({ answer })} />
          </>
        )}
      </Items>
      {items.length < 12 ? (
        <Button variant="outline" onClick={() => onChange([...items, { question: '', answer: '' }])}>
          질문 추가
        </Button>
      ) : null}
    </>
  )
}
