'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { toast } from '@/lib/components/ui/toast'
import {
  LINE_LIMIT,
  siteContentSchema,
  siteCopy,
  storeKinds,
  type SiteContent,
  type StoreKind,
} from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { FaqFields, MomentFields, SeasonFields } from './item-fields'
import { LongText, TextInput } from './fields'
import { SceneFields } from './scene-fields'
import { SectionOrder } from './section-order'

type Group = Exclude<keyof SiteContent, 'sections'>
const { sections: names, app: appCopy, stores } = siteCopy
const steps = ['today', 'week', 'year'] as const

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { app, hero, launch, demo, moments, seasons, faq, notify, contact, share } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends Group>(key: K, change: Partial<SiteContent[K]>) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }
  const patchStore = (kind: StoreKind, change: Partial<SiteContent['launch'][StoreKind]>) =>
    patch('launch', { [kind]: { ...launch[kind], ...change } })

  async function submit(submitted: FormEvent<HTMLFormElement>) {
    submitted.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...draft,
      demo: { ...demo, lines: demo.lines.filter((line) => line.trim()) },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="내용 고치기" action={saveButton} />

      <AdminSection title="앱과 첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="앱 이름" value={app.name} max={20} required onChange={(name) => patch('app', { name })} />
          <TextInput label="상표에 새기는 이름" value={app.mark} max={16} required onChange={(mark) => patch('app', { mark })} />
        </div>
        <LongText label="첫 화면 소개" value={hero.title} max={50} rows={2} required onChange={(title) => patch('hero', { title })} />
      </AdminSection>

      <AdminSection title="주머니 사진">
        <div className="grid gap-8">
          <SceneFields label="PC 사진(가로 4:3)" scene={hero.wide} mark={app.mark} onChange={(wide) => patch('hero', { wide })} />
          <SceneFields label="휴대폰 사진(세로 9:16)" scene={hero.tall} mark={app.mark} onChange={(tall) => patch('hero', { tall })} />
        </div>
      </AdminSection>

      <AdminSection title="출시">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="나오는 날" type="date" value={launch.date} required onChange={(date) => patch('launch', { date })} />
          <TextInput label="가격" value={launch.price} max={40} required onChange={(price) => patch('launch', { price })} />
        </div>
        {storeKinds.map((kind) => (
          <div key={kind} className="grid gap-4 sm:grid-cols-[1fr_200px]">
            <TextInput
              label={`${stores[kind].name} 주소`}
              type="url"
              value={launch[kind].url}
              max={300}
              hint="앱이 나온 뒤에 넣어 주세요. 비우면 누를 수 없는 이름만 나와요."
              onChange={(url) => patchStore(kind, { url })}
            />
            <div>
              <p className="mb-2 text-label font-semibold">공식 배지</p>
              <PhotoField
                label={`${stores[kind].name} 공식 배지`}
                image={launch[kind].badge}
                shape="badge"
                onChange={(badge) => patchStore(kind, { badge })}
                onClear={() => patchStore(kind, { badge: null })}
              />
            </div>
          </div>
        ))}
      </AdminSection>

      <AdminSection title="구간 순서">
        <SectionOrder
          sections={draft.sections}
          onChange={(sections) => setDraft((current) => ({ ...current, sections }))}
        />
      </AdminSection>

      <AdminSection title="휴대폰 속 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="묻는 말" value={demo.question} max={24} required onChange={(question) => patch('demo', { question })} />
          <TextInput label="빈칸에 보이는 말" value={demo.placeholder} max={24} required onChange={(placeholder) => patch('demo', { placeholder })} />
        </div>
        {steps.map((step) => (
          <div key={step} className="grid gap-4 sm:grid-cols-[1fr_1.6fr]">
            <TextInput
              label={`‘${appCopy.tabs[step]}’ 옆 제목`}
              value={demo[step].title}
              max={30}
              required
              onChange={(title) => patch('demo', { [step]: { ...demo[step], title } })}
            />
            <TextInput
              label="설명"
              value={demo[step].body}
              max={120}
              required
              onChange={(body) => patch('demo', { [step]: { ...demo[step], body } })}
            />
          </div>
        ))}
        <LongText
          label="한 주와 한 해를 채우는 견본 글"
          value={demo.lines.join('\n')}
          hint={`한 줄에 하나씩, ${LINE_LIMIT}자까지. 일곱 줄부터 예순 줄까지 넣어 주세요.`}
          rows={10}
          required
          onChange={(text) => patch('demo', { lines: text.split('\n') })}
        />
      </AdminSection>

      <AdminSection title={names.moments}>
        <TextInput label="제목" value={moments.title} max={40} required onChange={(title) => patch('moments', { title })} />
        <MomentFields items={moments.items} onChange={(items) => patch('moments', { items })} />
      </AdminSection>

      <AdminSection title={names.seasons}>
        <TextInput label="제목" value={seasons.title} max={40} required onChange={(title) => patch('seasons', { title })} />
        <TextInput label="설명" value={seasons.body} max={120} onChange={(body) => patch('seasons', { body })} />
        <SeasonFields items={seasons.items} onChange={(items) => patch('seasons', { items })} />
      </AdminSection>

      <AdminSection title={names.faq}>
        <FaqFields items={faq.items} onChange={(items) => patch('faq', { items })} />
      </AdminSection>

      <AdminSection title={names.notify}>
        <TextInput label="제목" value={notify.title} max={40} required onChange={(title) => patch('notify', { title })} />
        <TextInput label="설명" value={notify.note} max={120} onChange={(note) => patch('notify', { note })} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="신청 받는 마지막 날" type="date" value={notify.until} required onChange={(until) => patch('notify', { until })} />
          <TextInput
            label="신청을 모두 지우는 날"
            type="date"
            value={notify.deleteAfter}
            required
            hint="이날이 지나면 이메일이 모두 지워져요."
            onChange={(deleteAfter) => patch('notify', { deleteAfter })}
          />
        </div>
      </AdminSection>

      <AdminSection title="문의와 개인정보">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="회사나 팀 이름" value={contact.company} max={40} required onChange={(company) => patch('contact', { company })} />
          <TextInput label="문의 이메일" type="email" value={contact.email} max={80} required onChange={(email) => patch('contact', { email })} />
          <TextInput label="개인정보 담당자" value={contact.manager} max={30} required onChange={(manager) => patch('contact', { manager })} />
        </div>
      </AdminSection>

      <AdminSection title="메신저에 보낼 때">
        <TextInput label="제목" value={share.title} max={40} required onChange={(title) => patch('share', { title })} />
        <TextInput label="설명" value={share.description} max={80} required onChange={(description) => patch('share', { description })} />
        <PhotoField
          label="공유 사진(가로 1200×630)"
          image={share.image}
          shape="share"
          className="max-w-80"
          onChange={(image) => patch('share', { image })}
        />
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
