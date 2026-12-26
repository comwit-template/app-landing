'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import {
  fullDayLabel,
  signupSchema,
  siteCopy,
  storeKinds,
  type SignupView,
  type StoreKind,
} from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import { useSignup } from '@/services/app/state/signup'
import styles from './notify.module.css'

const { consent, stores } = siteCopy

export function SignupForm({ sent }: { sent: SignupView | null }) {
  const { notify } = useContent()
  const signup = useSignup((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const [email, setEmail] = useState(sent?.email ?? '')
  const [device, setDevice] = useState<StoreKind | null>(sent?.device ?? null)
  const [agreed, setAgreed] = useState(sent !== null)
  const [marketing, setMarketing] = useState(sent?.marketing ?? false)
  const [error, setError] = useState<{ field: PropertyKey; message: string } | null>(null)
  const rows = sampleSite
    ? [['저장 항목', '이메일 주소, 휴대폰 종류, 광고성 정보 수신 동의 여부'], ['이용 목적', '출시 알림 신청 체험'], [consent.until, '신청 취소 시까지']]
    : [...consent.rows, [consent.until, fullDayLabel(notify.deleteAfter)]]
  const message = error?.message ?? signup.error

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const parsed = signupSchema.safeParse({ email, device: device ?? undefined, marketing, agreed })
    if (parsed.success) {
      setError(null)
      await signup.actions.send(parsed.data)
      return
    }
    const [issue] = parsed.error.issues
    setError({ field: issue.path[0], message: issue.message })
    form.querySelector<HTMLElement>(`[data-field="${String(issue.path[0])}"]`)?.focus()
  }

  return (
    <form noValidate onSubmit={submit} className={styles.form}>
      <label className={styles.email}>
        <span>이메일</span>
        <Input
          bare
          type="email"
          inputMode="email"
          autoComplete="email"
          data-field="email"
          value={email}
          maxLength={120}
          placeholder="name@example.com"
          aria-invalid={error?.field === 'email' || undefined}
          onChange={(event) => {
            setEmail(event.target.value)
            setError(null)
          }}
        />
      </label>
      <fieldset className={styles.devices}>
        <legend>휴대폰 종류</legend>
        {storeKinds.map((kind, index) => (
          <Button
            key={kind}
            variant="plain"
            size="none"
            data-field={index === 0 ? 'device' : undefined}
            aria-pressed={device === kind}
            onClick={() => {
              setDevice(kind)
              setError(null)
            }}
          >
            {stores[kind].device}
          </Button>
        ))}
      </fieldset>
      <div className={styles.agrees}>
        <label>
          <Checkbox
            data-field="agreed"
            checked={agreed}
            onCheckedChange={(value) => {
              setAgreed(value)
              setError(null)
            }}
          />
          <span>
            <b>필수</b>
            {consent.required}
          </span>
        </label>
        <label>
          <Checkbox checked={marketing} onCheckedChange={setMarketing} />
          <span>
            <b>선택</b>
            {consent.optional}
          </span>
        </label>
      </div>
      <dl className={styles.consent}>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.small}>
        {consent.note}{' '}
        <Link href="/privacy">개인정보 처리방침</Link>
      </p>
      {sampleSite ? <p className={styles.notice}>{consent.sample}</p> : null}
      {message ? (
        <p role="alert" className={styles.error}>
          {message}
        </p>
      ) : null}
      <Button type="submit" variant="plain" size="none" className={styles.send} disabled={signup.isSending}>
        {signup.isSending ? '저장 중…' : sent ? '변경 내용 저장하기' : sampleSite ? '출시 알림 신청 체험하기' : '출시 알림 신청하기'}
      </Button>
      {sent ? (
        <Button variant="plain" size="none" className={styles.quiet} onClick={() => signup.actions.edit(false)}>
          수정 취소
        </Button>
      ) : null}
    </form>
  )
}
