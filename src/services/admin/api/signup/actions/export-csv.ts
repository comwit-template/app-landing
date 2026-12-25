'use server'

import { kstDateTime } from '@/lib/kst'
import { siteCopy } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { signupRepository } from '@/server/repository'
import { openSite } from '@/server/site'

const LIMIT = 200
/** 따옴표를 지키고, 적은 글이 수식으로 실행되지 않게 한다. */
const cell = (text: string) =>
  `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`

async function _exportCsv(): Promise<string> {
  await requireAdmin()
  await openSite()
  const rows = [['이메일', '휴대폰', '광고 수신', '신청한 때']]
  for (let page = 1; ; page++) {
    const found = await signupRepository.findAll({ marketing: null }, { page, limit: LIMIT })
    for (const item of found.items)
      rows.push([
        item.email,
        siteCopy.stores[item.device].device,
        item.marketing ? '동의' : '',
        kstDateTime(item.updatedAt).slice(0, -3),
      ])
    if (page >= found.totalPages) break
  }
  return rows.map((row) => row.map(cell).join(',')).join('\r\n')
}

export const exportCsv = createAction(_exportCsv)
