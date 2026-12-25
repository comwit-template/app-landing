'use client'

import { cn } from '@/lib/utils'
import { adminCardRaised } from '@/services/admin/_components'
import type { SignupSummary } from '@/services/admin/state/signup'

/** 나오는 날 메일을 보낼 사람 수를 크게, 어느 스토어 주소를 보낼지는 옆에. */
export function Totals({ summary }: { summary: SignupSummary }) {
  const blocks = [{ label: '알림 받을 분', total: summary.total }, ...summary.devices]
  return (
    <dl className={cn(adminCardRaised, 'grid grid-cols-3 divide-x divide-border')}>
      {blocks.map(({ label, total }) => (
        <div key={label} className="px-4 py-5 sm:px-6">
          <dt className="text-body-sm text-muted-foreground">{label}</dt>
          <dd className="mt-2 font-mark text-[34px] leading-none text-primary-ink sm:text-[46px]">
            {total.toLocaleString('ko-KR')}
            <span className="ml-1 font-sans text-body text-foreground">명</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
