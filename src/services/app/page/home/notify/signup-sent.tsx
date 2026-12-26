'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { copyText } from '@/lib/copy-text'
import { fullDayLabel, siteCopy, type SignupView } from '@/lib/site'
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
        {sampleSite ? '신청 체험 내역' : '출시 알림 신청 내역'}
      </p>
      {sampleSite ? <p className={styles.notice}>{siteCopy.consent.sample}</p> : null}
      <dl className={styles.receipt}>
        <div>
          <dt>이메일</dt>
          <dd>{sent.email}</dd>
        </div>
        <div>
          <dt>출시일</dt>
          <dd>{fullDayLabel(launch.date)}</dd>
        </div>
        <div>
          <dt>기기 · 스토어</dt>
          <dd>{siteCopy.stores[sent.device].device} · {siteCopy.stores[sent.device].name}</dd>
        </div>
        <div>
          <dt>광고성 정보 수신</dt>
          <dd>{sent.marketing ? '동의' : '미동의'}</dd>
        </div>
        <div>
          <dt>{siteCopy.consent.until}</dt>
          <dd>{sampleSite ? '신청 취소 시까지' : fullDayLabel(notify.deleteAfter)}</dd>
        </div>
      </dl>
      <div className={styles.manage}>
        {canEdit ? (
          <Button variant="plain" size="none" onClick={() => signup.actions.edit(true)}>
            신청 정보 수정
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
                '신청 확인 링크를 복사했습니다. 링크를 가진 사람은 누구나 신청 정보를 수정하거나 취소할 수 있습니다.',
              )
            }
          >
            신청 확인 링크 복사
          </Button>
        )}
      </div>
      <p className={styles.small}>이 브라우저에서 출시 알림을 다시 열면 신청 내역을 확인하거나 취소할 수 있습니다.</p>
    </div>
  )
}
