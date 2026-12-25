'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { copyText } from '@/lib/copy-text'
import { dayLabel, fullDayLabel, siteCopy, type SignupView } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import { useSignup } from '@/services/app/state/signup'
import styles from './notify.module.css'

/** 신청 확인. 다시 열어도 여기부터 보이고 바로 고치거나 취소할 수 있다. */
export function SignupSent({ sent, canEdit }: { sent: SignupView; canEdit: boolean }) {
  const { launch, notify } = useContent()
  const signup = useSignup((state) => ({
    token: state.token,
    isFresh: state.isFresh,
    actions: state.actions,
  }))
  const box = useRef<HTMLDivElement>(null)
  const { isFresh } = signup
  useEffect(() => {
    if (!isFresh) return
    box.current?.focus({ preventScroll: true })
    box.current?.scrollIntoView({ block: 'center' })
  }, [isFresh])
  return (
    <div ref={box} tabIndex={-1} className={styles.sent}>
      <p role="status" className={styles.done} data-fresh={isFresh}>
        신청해 두었어요
      </p>
      <dl className={styles.receipt}>
        <div>
          <dt>이메일</dt>
          <dd>{sent.email}</dd>
        </div>
        <div>
          <dt>보내는 날</dt>
          <dd>{dayLabel(launch.date)}</dd>
        </div>
        <div>
          <dt>받는 주소</dt>
          <dd>{siteCopy.stores[sent.device].name}</dd>
        </div>
        <div>
          <dt>새 소식</dt>
          <dd>{sent.marketing ? '받아요' : '받지 않아요'}</dd>
        </div>
        <div>
          <dt>{siteCopy.consent.until}</dt>
          <dd>{fullDayLabel(notify.deleteAfter)}</dd>
        </div>
      </dl>
      <div className={styles.manage}>
        {canEdit ? (
          <Button variant="plain" size="none" onClick={() => signup.actions.edit(true)}>
            고치기
          </Button>
        ) : null}
        <Button variant="plain" size="none" onClick={() => signup.actions.withdraw()}>
          신청 취소
        </Button>
        {sampleSite ? null : (
          <Button
            variant="plain"
            size="none"
            onClick={() =>
              copyText(
                `${location.origin}${location.pathname}#notify=${signup.token}`,
                '확인 주소를 복사했어요. 이 주소로는 누구나 고치고 취소할 수 있어요.',
              )
            }
          >
            확인 주소 복사
          </Button>
        )}
      </div>
      <p className={styles.small}>
        {sampleSite
          ? '견본이라 이 브라우저에만 남아 있고 메일은 가지 않아요.'
          : '이 브라우저에서 다시 열면 여기서 확인하고 취소할 수 있어요.'}
      </p>
    </div>
  )
}
