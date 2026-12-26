'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Fabric, PocketLabel, sceneVars } from '@/lib/components/pocket'
import { fullDayLabel, isOn, openStores, siteCopy, storeKinds } from '@/lib/site'
import { StoreLinks, useContent } from '@/services/app/_components'
import { useDiary } from '@/services/app/state/diary'
import { Phone } from '../phone'
import styles from './stage.module.css'
import { screens, useBeat } from './use-beat'

/**
 * 주머니에서 휴대폰이 올라오는 첫 화면. 내리는 만큼 올라오고, 다 올라오면 오늘, 한 주, 한 해로 바뀐다.
 * 휴대폰은 셔츠 사진과 주머니 앞면 사진 사이에 있고 셋이 한 상자 안에서 같이 움직인다.
 */
export function Stage({ today }: { today: string }) {
  const content = useContent()
  const { hero, app, demo, launch } = content
  const stage = useRef<HTMLElement>(null)
  const { screen, isOut, isMoving, isCalm, goTo } = useBeat(stage)
  const { open } = useDiary((state) => ({ actions: state.actions })).actions
  useEffect(() => open(), [open])
  return (
    <section ref={stage} id="stage" className={styles.stage} aria-label={app.name}>
      <div className={styles.view} style={{ ...sceneVars(hero.wide, 'wide-'), ...sceneVars(hero.tall, 'tall-') }}>
        <div className={styles.world}>
          <Fabric photo={hero.wide.photo} tall={hero.tall.photo} />
          <div className={styles.phone}>
            <Phone today={today} screen={screen} isOut={isOut || isCalm} onScreen={goTo} />
          </div>
          <div className={styles.shade} />
          <Fabric photo={hero.wide.photo} tall={hero.tall.photo} front />
          <PocketLabel>{app.mark}</PocketLabel>
        </div>
        <div className={styles.words}>
          <div className={styles.hero} data-shown={!isMoving} inert={isMoving}>
            <p className={styles.intro}>{demo.today.title}</p>
            <h1>{hero.title}</h1>
            <div className={styles.launch}>
              {openStores(content).length ? (
                <StoreLinks />
              ) : (
                <>
                  <p>
                    <time dateTime={launch.date}>{fullDayLabel(launch.date)} 출시</time>
                    {' · '}{launch.price}{' · '}{storeKinds.map((kind) => siteCopy.stores[kind].device).join('·')}
                  </p>
                  {isOn(content, 'notify') ? <Link href="#notify">{siteCopy.sections.notify} 신청하기</Link> : null}
                </>
              )}
            </div>
          </div>
          {screens.map((name) => (
            <div key={name} className={styles.step} data-shown={isOut && screen === name}>
              <h2>{demo[name].title}</h2>
              <p>{demo[name].body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
