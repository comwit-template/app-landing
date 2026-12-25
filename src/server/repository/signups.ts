import 'server-only'
import { and, count, desc, eq, gte, ne } from 'drizzle-orm'
import type { SignupInput, StoreKind } from '@/lib/site'
import { getDb } from '@/server/db'
import { signups } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Signup = typeof signups.$inferSelect
export type SignupTotal = { device: StoreKind; marketing: boolean; total: number }

/** 최근에 신청하거나 고친 순서. */
async function findAll(
  filter: { marketing: boolean | null },
  { page, limit }: PageRequest,
): Promise<Pageable<Signup>> {
  const db = await getDb()
  const where = filter.marketing === null ? undefined : eq(signups.marketing, filter.marketing)
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(signups)
      .where(where)
      .orderBy(desc(signups.updatedAt), desc(signups.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(signups).where(where),
  ])
  return toPage(items, total, { page, limit })
}

/** 휴대폰과 광고 수신 동의에 따라 나눈 수. */
async function totals(): Promise<SignupTotal[]> {
  const db = await getDb()
  return db
    .select({ device: signups.device, marketing: signups.marketing, total: count() })
    .from(signups)
    .groupBy(signups.device, signups.marketing)
}

async function findByToken(tokenHash: string): Promise<Signup | null> {
  const db = await getDb()
  const [signup] = await db.select().from(signups).where(eq(signups.tokenHash, tokenHash))
  return signup ?? null
}

/** 장난 신청을 막을 때 센다. */
async function countSince(since: Date): Promise<number> {
  const db = await getDb()
  const [{ total }] = await db
    .select({ total: count() })
    .from(signups)
    .where(gte(signups.createdAt, since))
  return total
}

/** 같은 열쇠로 다시 보내면 고친다. 한 이메일에는 마지막 신청 하나만 남긴다. */
async function save(tokenHash: string, { agreed: _agreed, ...input }: SignupInput): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const values = { ...input, consentedAt: now, updatedAt: now }
  await db.batch([
    db.delete(signups).where(and(eq(signups.email, input.email), ne(signups.tokenHash, tokenHash))),
    db
      .insert(signups)
      .values({ id: uuid(), tokenHash, createdAt: now, ...values })
      .onConflictDoUpdate({ target: signups.tokenHash, set: values }),
  ])
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.delete(signups).where(eq(signups.id, id))
}

async function removeByToken(tokenHash: string): Promise<void> {
  const db = await getDb()
  await db.delete(signups).where(eq(signups.tokenHash, tokenHash))
}

async function removeAll(): Promise<void> {
  const db = await getDb()
  await db.delete(signups)
}

export const signupRepository = {
  findAll,
  totals,
  findByToken,
  countSince,
  save,
  remove,
  removeByToken,
  removeAll,
}
