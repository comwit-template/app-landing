/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { SiteContent, StoreKind } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 사이트 내용. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  launchDate: text('launch_date').notNull(),
  /** 구간, 문구, 사진까지 화면에 나오는 모든 것. */
  content: text('content', { mode: 'json' }).$type<SiteContent>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 출시 알림 신청. 개인정보라서 지울 때는 행을 완전히 지운다. */
export const signups = sqliteTable(
  'signups',
  {
    id: text('id').primaryKey(),
    /** 확인하고 취소하는 열쇠의 SHA-256. 열쇠 자체는 신청한 사람의 브라우저에만 있다. */
    tokenHash: text('token_hash').notNull().unique(),
    email: text('email').notNull().unique(),
    device: text('device').$type<StoreKind>().notNull(),
    /** 광고성 정보 수신 동의. */
    marketing: integer('marketing', { mode: 'boolean' }).notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('signups_marketing_idx').on(t.marketing, t.updatedAt),
    index('signups_updated_idx').on(t.updatedAt),
    index('signups_created_idx').on(t.createdAt),
  ],
)
