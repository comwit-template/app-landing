'use server'

import { kstRelativeTime } from '@/lib/kst'
import { fullDayLabel, siteCopy, storeKinds } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { signupRepository, type PageRequest } from '@/server/repository'
import { openSite } from '@/server/site'
import type { SignupFilter, SignupList } from '../types'

async function _findAll(filter: SignupFilter, pageable: PageRequest): Promise<SignupList> {
  await requireAdmin()
  const content = await openSite()
  if (!content) throw new ActionError('사이트 내용을 아직 옮기지 않았어요.')
  const [found, totals] = await Promise.all([
    signupRepository.findAll(filter, pageable),
    signupRepository.totals(),
  ])
  const sum = (rows: typeof totals) => rows.reduce((all, row) => all + row.total, 0)
  return {
    ...found,
    items: found.items.map((item) => ({
      id: item.id,
      email: item.email,
      deviceLabel: siteCopy.stores[item.device].device,
      marketing: item.marketing,
      updatedLabel: kstRelativeTime(item.updatedAt),
    })),
    summary: {
      total: sum(totals),
      marketing: sum(totals.filter((row) => row.marketing)),
      devices: storeKinds.map((kind) => ({
        label: siteCopy.stores[kind].device,
        total: sum(totals.filter((row) => row.device === kind)),
      })),
      until: fullDayLabel(content.notify.until),
      deleteAfter: fullDayLabel(content.notify.deleteAfter),
    },
  }
}

export const findAll = createAction(_findAll)
