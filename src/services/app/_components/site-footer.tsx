'use client'

import Link from 'next/link'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from './use-content'

export function SiteFooter() {
  const { app, contact } = useContent()
  return (
    <footer className="bg-indigo px-5 pt-14 pb-[calc(40px+env(safe-area-inset-bottom))] text-sheet sm:px-[5vw]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
        <p className="font-mark text-[34px] leading-none">{app.mark}</p>
        <ul className="flex flex-wrap gap-x-7 text-[15px]">
          <li>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-thread-light">
              개인정보 처리방침
            </Link>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center hover:text-thread-light">
              {contact.email}
            </a>
          </li>
        </ul>
      </div>
      <p className="mt-6 text-[14px] text-sheet/75">
        {contact.company}
        {sampleSite ? <span className="ml-3">앱과 회사, 날짜는 견본이에요.</span> : null}
      </p>
    </footer>
  )
}
