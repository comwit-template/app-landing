'use client'

import { DownloadIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminSignup } from '@/services/admin/state/signup'
import { Totals } from './totals'

export default function Signups() {
  const signup = useAdminSignup((state) => ({
    list: state.list.load({ marketing: state.marketing, page: state.page }),
    marketing: state.marketing,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const { items, summary, page, totalPages } = signup.list.data
  if (signup.list.isLoading)
    return (
      <AdminPage>
        <Skeleton className="h-[560px] w-full rounded-card" />
      </AdminPage>
    )
  if (signup.list.isError)
    return (
      <AdminPage>
        <EmptyState title="신청을 불러오지 못했어요" description="잠시 뒤에 새로고침해 주세요." />
      </AdminPage>
    )
  return (
    <AdminPage>
      <AdminPageHeader
        title="출시 알림 신청"
        description={`${summary.until}까지 받고, ${summary.deleteAfter}이 지나면 모두 지워요.`}
        action={
          <Button
            variant="outline"
            size="lg"
            disabled={signup.isSaving || summary.total === 0}
            onClick={() => signup.actions.download()}
          >
            <DownloadIcon />
            엑셀로 받기
          </Button>
        }
      />
      <Totals summary={summary} />
      <SegmentedControl<'agreed' | null>
        aria-label="신청 고르기"
        value={signup.marketing ? 'agreed' : null}
        onValueChange={(value) => signup.actions.filter(value === 'agreed' ? true : null)}
        options={[
          { label: '전체', value: null, count: summary.total },
          { label: '광고 수신 동의', value: 'agreed', count: summary.marketing },
        ]}
      />
      {items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={signup.list.isFetching}
        >
          {items.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2.5 pr-2 pl-4 text-body-sm sm:grid-cols-[minmax(0,1.8fr)_1fr_1fr_96px_auto] sm:pl-6"
            >
              <span className="truncate text-body font-semibold">{item.email}</span>
              <span className="text-muted-foreground max-sm:col-start-1 max-sm:row-start-2">
                {item.deviceLabel}
                {item.marketing ? <span className="sm:hidden">, 광고 수신 동의</span> : null}
              </span>
              <span className="max-sm:hidden">{item.marketing ? '광고 수신 동의' : ''}</span>
              <span className="text-right text-label text-muted-foreground max-sm:hidden">
                {item.updatedLabel}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-11 text-muted-foreground max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1"
                aria-label={`${item.email} 신청 지우기`}
                disabled={signup.isSaving}
                onClick={() => signup.actions.remove(item)}
              >
                <Trash2Icon />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={signup.marketing ? '광고 수신에 동의한 신청이 아직 없어요' : '아직 들어온 신청이 없어요'}
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={signup.actions.setPage} />
    </AdminPage>
  )
}
