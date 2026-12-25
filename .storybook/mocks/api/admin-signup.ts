import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { fullDayLabel, siteCopy, storeKinds, type StoreKind } from '../../../src/lib/site'
import type { AdminSignupAPI, SignupItem } from '../../../src/services/admin/api/signup'

const { notify } = sampleData.content
type Row = SignupItem & { device: StoreKind }

// 모두 지어낸 주소다. example.com 은 메일이 가지 않는 주소다.
const row = (id: number, name: string, device: StoreKind, marketing: boolean, updatedLabel: string): Row => ({
  id: String(id),
  email: `${name}@example.com`,
  device,
  deviceLabel: siteCopy.stores[device].device,
  marketing,
  updatedLabel,
})
const samples = () => [
  row(1, 'jiwoo.han', 'ios', true, '8분 전'),
  row(2, 'doyoon', 'android', false, '1시간 전'),
  row(3, 'suan.bae', 'ios', false, '3시간 전'),
  row(4, 'haram0412', 'ios', true, '어제'),
  row(5, 'eden.yoon', 'android', true, '어제'),
  row(6, 'daon', 'ios', false, '2일 전'),
  row(7, 'giyul.nam', 'android', false, '2일 전'),
  row(8, 'eunjae', 'ios', true, '3일 전'),
  row(9, 'gaon.ryu', 'ios', false, '4일 전'),
  row(10, 'sia', 'android', true, '5일 전'),
]
let rows = samples()

export const signup = {
  findAll: fn<AdminSignupAPI['findAll']>(),
  remove: fn<AdminSignupAPI['remove']>(),
  exportCsv: fn<AdminSignupAPI['exportCsv']>(async () => '"이메일"'),
} satisfies AdminSignupAPI

export function resetSignups(initial = samples()) {
  rows = initial
  signup.findAll.mockReset().mockImplementation(async ({ marketing }, { page, limit }) => {
    const items = rows.filter((item) => marketing === null || item.marketing === marketing)
    return {
      items: items.map(({ device: _device, ...item }) => item),
      total: items.length,
      page,
      limit,
      totalPages: Math.ceil(items.length / limit),
      summary: {
        total: rows.length,
        marketing: rows.filter((item) => item.marketing).length,
        devices: storeKinds.map((kind) => ({
          label: siteCopy.stores[kind].device,
          total: rows.filter((item) => item.device === kind).length,
        })),
        until: fullDayLabel(notify.until),
        deleteAfter: fullDayLabel(notify.deleteAfter),
      },
    }
  })
  signup.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
