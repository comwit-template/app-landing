'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { isOn, openStores, siteCopy } from '@/lib/site'
import { StoreLinks, useContent } from '@/services/app/_components'
import styles from './top-bar.module.css'

/** 첫 화면에서는 메뉴만 있고, 주머니를 지나면 이름과 알림 단추가 위에 남는다. */
export function TopBar() {
  const content = useContent()
  const [isPast, setPast] = useState(false)
  useEffect(() => {
    const stage = document.getElementById('stage')
    if (!stage) return
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      rootMargin: '-64px 0px 0px 0px',
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])
  const links = (['faq', 'notify'] as const).filter((kind) => isOn(content, kind))
  return (
    <>
      <header className={styles.top}>
        <nav aria-label="메뉴">
          {links.map((kind) => (
            <Link key={kind} href={`#${kind}`}>
              {siteCopy.sections[kind]}
            </Link>
          ))}
        </nav>
      </header>
      <div className={styles.bar} data-shown={isPast} inert={!isPast}>
        <Link href="/" className={styles.mark} onClick={() => scrollTo({ top: 0 })}>
          {content.app.mark}
        </Link>
        {openStores(content).length ? (
          <StoreLinks className="max-sm:hidden" />
        ) : isOn(content, 'notify') ? (
          <Link href="#notify" className={styles.notify}>
            {siteCopy.sections.notify} 신청하기
          </Link>
        ) : null}
      </div>
    </>
  )
}
