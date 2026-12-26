'use client'

import { useEffect, useRef } from 'react'
import { Fabric, PocketLabel, sceneVars } from '@/lib/components/pocket'
import { fullDayLabel, dayParts, openStores, siteCopy, storeKinds, today } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { StoreLinks, useContent } from '@/services/app/_components'
import { useSignup } from '@/services/app/state/signup'
import styles from './notify.module.css'
import { SignupForm } from './signup-form'
import { SignupSent } from './signup-sent'

/** 주머니에 꽂아 둔 종이 한 장. 신청하고, 확인하고, 취소하는 일이 모두 이 종이에서 끝난다. */
export function NotifySection() {
  const content = useContent()
  const { hero, launch, notify } = content
  const signup = useSignup((state) => ({
    sent: state.sent,
    isReady: state.isReady,
    isEditing: state.isEditing,
    actions: state.actions,
  }))
  const { open } = signup.actions
  useEffect(() => {
    void open()
  }, [open])
  // 종이가 길어지면 주머니도 그만큼 내려간다.
  const section = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!inner.current) return
    const observer = new ResizeObserver(([entry]) =>
      section.current?.style.setProperty('--inner', `${Math.ceil(entry.borderBoxSize[0].blockSize)}px`),
    )
    observer.observe(inner.current)
    return () => observer.disconnect()
  }, [])
  const { month, day } = dayParts(launch.date)
  // 견본은 날짜가 지나도 신청해 볼 수 있다.
  const isOpen = sampleSite || today() <= notify.until
  const isReleased = openStores(content).length > 0
  return (
    <div
      ref={section}
      className={styles.notify}
      style={{ ...sceneVars(hero.wide, 'wide-'), ...sceneVars(hero.tall, 'tall-') }}
    >
      <div className={styles.world} aria-hidden="true">
        <Fabric photo={hero.wide.photo} tall={hero.tall.photo} lazy />
      </div>
      <div ref={inner} className={styles.inner}>
        <div className={styles.words}>
          <p className={styles.day}>
            <time dateTime={launch.date} aria-label={fullDayLabel(launch.date)}>
              {month}.{day}
            </time>
          </p>
          <h2>{notify.title}</h2>
          {sampleSite ? (
            <p>출시 알림은 앱 다운로드 링크를 담은 이메일 한 통입니다. 여기서는 신청 과정만 체험할 수 있습니다.</p>
          ) : isOpen && notify.note ? <p>{notify.note}</p> : null}
          <dl className={styles.facts}>
            <div>
              <dt>스토어</dt>
              <dd>
                {isReleased ? (
                  <StoreLinks />
                ) : (
                  storeKinds.map((kind) => siteCopy.stores[kind].name).join(', ')
                )}
              </dd>
            </div>
            {!sampleSite && isOpen ? (
              <div>
                <dt>신청 마감</dt>
                <dd>{fullDayLabel(notify.until)}</dd>
              </div>
            ) : null}
            <div>
              <dt>가격</dt>
              <dd>{launch.price}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.slip} aria-busy={!signup.isReady}>
          {signup.sent && !signup.isEditing ? (
            <SignupSent sent={signup.sent} canEdit={isOpen} />
          ) : isOpen ? (
            <SignupForm key={signup.isEditing ? 'edit' : 'new'} sent={signup.sent} />
          ) : (
            <p className={styles.closed}>출시 알림 신청은 {fullDayLabel(notify.until)}에 마감했습니다.</p>
          )}
        </div>
      </div>
      <div className={styles.world} data-front="true" aria-hidden="true">
        <Fabric photo={hero.wide.photo} tall={hero.tall.photo} front lazy />
        <PocketLabel>{content.app.mark}</PocketLabel>
      </div>
    </div>
  )
}
