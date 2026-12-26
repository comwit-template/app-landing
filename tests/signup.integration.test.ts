import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { SignupInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: true }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
}))
vi.mock('@/server/storage', () => ({ createPresignedUploadUrl: vi.fn() }))

import { sampleData } from '@/lib/sample-site'
import { signups } from '@/server/db/schema'
import { signupRepository, siteRepository } from '@/server/repository'
import { media } from '@/services/admin/api/media'
import { signup as adminSignup } from '@/services/admin/api/signup'
import { site as adminSite } from '@/services/admin/api/site'
import { signup } from '@/services/app/api/signup'
import { site } from '@/services/app/api/site'

// 견본의 날짜를 바꿔도 테스트가 깨지지 않게 여기서 정한다.
const content = {
  ...sampleData.content,
  notify: { ...sampleData.content.notify, until: '2027-03-01', deleteAfter: '2027-04-30' },
}
const input: SignupInput = { email: 'kim@example.com', device: 'ios', marketing: false, agreed: true }
const page = { page: 1, limit: 30 }
const list = () => adminSignup.findAll({ marketing: null }, page)
let close: () => void
beforeEach(async () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-10T03:00:00Z') })
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  await siteRepository.save(content)
})
afterEach(() => {
  close()
  vi.useRealTimers()
})

it('신청하고, 다시 열어 고치고, 취소하면 이메일까지 사라진다', async () => {
  const { token } = await signup.send({ ...input, email: ' Kim@Example.com ' }, null)
  expect(await signup.find(token)).toEqual({ email: 'kim@example.com', device: 'ios', marketing: false })

  expect(await signup.send({ ...input, device: 'android', marketing: true }, token)).toEqual({ token })
  expect(await signup.find(token)).toMatchObject({ device: 'android', marketing: true })
  expect((await list()).total).toBe(1)

  await signup.withdraw(token)
  expect(await signup.find(token)).toBeNull()
  expect(await context.db!.select().from(signups)).toEqual([])
})

it('같은 이메일로 다시 신청하면 마지막 신청만 남고, 이미 있다는 말은 하지 않는다', async () => {
  const first = await signup.send(input, null)
  const second = await signup.send({ ...input, device: 'android' }, null)
  expect(second.token).not.toBe(first.token)
  expect(await signup.find(first.token)).toBeNull()
  expect((await list()).total).toBe(1)
  // 다른 신청을 그 이메일로 고쳐도 하나만 남는다.
  const other = await signup.send({ ...input, email: 'lee@example.com' }, null)
  await signup.send(input, other.token)
  expect((await list()).items.map(({ email }) => email)).toEqual(['kim@example.com'])
  expect(await signup.find(other.token)).toMatchObject({ email: 'kim@example.com' })
})

it('열쇠를 DB에 그대로 두지 않고, 모르는 열쇠로는 볼 수도 고칠 수도 없다', async () => {
  const { token } = await signup.send(input, null)
  expect(JSON.stringify(await context.db!.select().from(signups))).not.toContain(token)
  const guess = 'x'.repeat(32)
  expect(await signup.find(guess)).toBeNull()
  expect(await signup.find("' or 1=1")).toBeNull()
  // 지워진 신청의 열쇠로 보내면 새 신청이 된다.
  const second = await signup.send({ ...input, email: 'lee@example.com' }, guess)
  expect(second.token).not.toBe(guess)
  expect((await list()).total).toBe(2)
})

it('관리자에서 휴대폰과 광고 수신 동의에 따라 수를 센다', async () => {
  await signup.send(input, null)
  await signup.send({ ...input, email: 'lee@example.com', device: 'android', marketing: true }, null)
  await signup.send({ ...input, email: 'park@example.com', marketing: true }, null)
  const { summary } = await list()
  expect(summary).toMatchObject({ total: 3, marketing: 2 })
  expect(summary.devices.map(({ total }) => total)).toEqual([2, 1])
  expect((await adminSignup.findAll({ marketing: true }, page)).total).toBe(2)
})

it('엑셀 파일에 모두 들어가고 적은 글이 수식으로 실행되지 않는다', async () => {
  await signup.send({ ...input, email: '+cmd@example.com' }, null)
  await signup.send({ ...input, email: 'lee@example.com', marketing: true }, null)
  const csv = await adminSignup.exportCsv()
  expect(csv.split('\r\n')).toHaveLength(3)
  expect(csv).toContain(`"'+cmd@example.com"`)
  expect(csv).toContain('"동의"')
})

it('마감이 지나거나 구간을 끄면 받지 않는다', async () => {
  const { token } = await signup.send(input, null)
  vi.setSystemTime(new Date('2027-03-01T14:59:00Z'))
  await signup.send({ ...input, device: 'android' }, token)
  vi.setSystemTime(new Date('2027-03-01T15:00:00Z'))
  await expect(signup.send(input, token)).rejects.toThrow('마감했습니다')
  // 마감 뒤에도 확인하고 취소할 수는 있다.
  expect(await signup.find(token)).toMatchObject({ device: 'android' })
  await signup.withdraw(token)
  expect(await signup.find(token)).toBeNull()

  vi.setSystemTime(new Date('2027-01-10T03:00:00Z'))
  await siteRepository.save({
    ...content,
    sections: content.sections.map((item) => (item.kind === 'notify' ? { ...item, on: false } : item)),
  })
  await expect(signup.send(input, null)).rejects.toThrow('받지 않습니다')
})

it('지우기로 약속한 날이 지나면 사이트를 열 때 신청이 모두 사라진다', async () => {
  await signup.send(input, null)
  vi.setSystemTime(new Date('2027-04-30T14:59:00Z'))
  await site.find()
  expect((await signupRepository.totals()).length).toBe(1)
  vi.setSystemTime(new Date('2027-04-30T15:00:00Z'))
  await site.find()
  expect(await signupRepository.totals()).toEqual([])
})

it('잘못된 값과 한꺼번에 몰리는 장난 신청을 막는다', async () => {
  for (const wrong of [{ agreed: false }, { email: '' }, { email: 'kim' }, { device: 'web' }, { marketing: 'yes' }])
    await expect(signup.send({ ...input, ...wrong } as SignupInput, null)).rejects.toThrow('다시 확인')
  const { token } = await signup.send(input, null)
  vi.spyOn(signupRepository, 'countSince').mockResolvedValue(1000)
  await expect(signup.send({ ...input, email: 'lee@example.com' }, null)).rejects.toThrow('신청이 많아')
  // 이미 신청한 사람은 그때도 고칠 수 있다.
  await signup.send({ ...input, marketing: true }, token)
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  const { token } = await signup.send(input, null)
  const id = (await list()).items[0].id
  context.admin = false
  for (const call of [
    () => list(),
    () => adminSignup.remove(id),
    () => adminSignup.exportCsv(),
    () => adminSite.find(),
    () => adminSite.save(content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect(await signup.find(token)).not.toBeNull()
})
