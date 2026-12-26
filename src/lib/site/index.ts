import { z } from 'zod'

export { siteCopy } from './copy'
export * from './day'
export * from './diary'

/** 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
const day = z.iso.date('날짜를 골라 주세요.')
const percent = z.number('0부터 100 사이 숫자를 넣어 주세요.').min(0).max(100)

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})

/**
 * 주머니 사진 한 장과, 그 사진 위의 자리. 숫자는 모두 사진 크기의 % 다.
 * 사진을 바꾸면 자리도 같이 맞춘다. 휴대폰은 `rim` 아래로 들어간 만큼 가려진다.
 */
export const sceneSchema = z.object({
  photo: photoSchema,
  /** 주머니 입구의 높이. 주머니 왼쪽 끝, 가운데, 오른쪽 끝. */
  rim: z.tuple([percent, percent, percent]),
  /** 주머니의 왼쪽 끝과 오른쪽 끝. */
  left: percent,
  right: percent,
  /** 이름을 새기는 천 상표의 가운데와 폭, 기울기(도). */
  label: z.object({ x: percent, y: percent, width: percent, turn: z.number().min(-20).max(20) }),
})
export type Scene = z.infer<typeof sceneSchema>

const storeSchema = (host: string) =>
  z.object({
    /** 비워 두면 누를 수 없는 이름으로만 나온다. */
    url: z.union([
      z.literal(''),
      z.url('스토어 주소가 올바르지 않아요.').max(300).startsWith(`https://${host}/`, `https://${host}/ 로 시작하는 주소를 넣어 주세요.`),
    ]),
    /** 애플과 구글이 나눠 주는 공식 배지. 없으면 글자로 나온다. */
    badge: photoSchema.nullable(),
  })

export const sectionKinds = ['moments', 'seasons', 'faq', 'notify'] as const
export type SectionKind = (typeof sectionKinds)[number]

export const LINE_LIMIT = 40
const diaryLine = line(LINE_LIMIT)
const step = z.object({ title: line(30), body: line(120) })

export const siteContentSchema = z.object({
  app: z.object({
    name: line(20),
    /** 천 상표와 위쪽 줄에 새기는 이름. */
    mark: line(16),
  }),
  hero: z.object({
    title: line(50),
    wide: sceneSchema,
    tall: sceneSchema,
    /** 화면 자리가 뚫린 휴대폰 사진. 없으면 화면 파일이 그린 테두리를 쓴다. */
    frame: z
      .object({
        photo: photoSchema,
        screen: z.object({ x: percent, y: percent, width: percent, height: percent }),
      })
      .nullable(),
  }),
  launch: z.object({
    date: day,
    price: line(40),
    ios: storeSchema('apps.apple.com'),
    android: storeSchema('play.google.com'),
  }),
  demo: z.object({
    question: line(24),
    placeholder: line(24),
    today: step,
    week: step,
    year: step,
    /** 한 주와 한 해를 채우는 견본 글. 날짜마다 차례로 돌아간다. */
    lines: z.array(diaryLine).min(7, '견본 글은 일곱 줄부터 넣어 주세요.').max(60),
  }),
  moments: z.object({
    title: line(40),
    items: z
      .array(z.object({ time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, '시간을 골라 주세요.'), place: line(16), line: diaryLine, photo: photoSchema }))
      .max(8),
  }),
  seasons: z.object({
    title: line(40),
    body: optional(120),
    items: z.array(z.object({ month: line(8), line: diaryLine, photo: photoSchema })).max(4),
  }),
  faq: z.object({ items: z.array(z.object({ question: line(60), answer: line(300) })).max(12) }),
  notify: z.object({
    title: line(40),
    note: optional(120),
    /** 이날까지 신청을 받고 고칠 수 있다. */
    until: day,
    /** 이날이 지나면 신청을 모두 지운다. */
    deleteAfter: day,
  }),
  contact: z.object({
    company: line(40),
    email: z.email('이메일을 확인해 주세요.').max(80),
    /** 개인정보를 맡은 사람. */
    manager: line(30),
  }),
  /** 메신저에 보낼 때 나오는 제목, 설명, 사진(1200×630). */
  share: z.object({ title: line(40), description: line(80), image: photoSchema }),
  /** 보이는 순서. 끈 구간은 나오지 않는다. */
  sections: z
    .array(z.object({ kind: z.enum(sectionKinds), on: z.boolean() }))
    .length(sectionKinds.length)
    .refine((list) => new Set(list.map(({ kind }) => kind)).size === list.length, '구간이 겹쳐요.'),
})
export type SiteContent = z.infer<typeof siteContentSchema>
export type Photo = z.infer<typeof photoSchema>

export const isOn = (content: SiteContent, kind: SectionKind) =>
  content.sections.some((section) => section.kind === kind && section.on)

export const storeKinds = ['ios', 'android'] as const
export type StoreKind = (typeof storeKinds)[number]
/** 주소를 넣은 스토어. 하나라도 있으면 앱이 나온 것으로 본다. */
export const openStores = ({ launch }: SiteContent) => storeKinds.filter((kind) => launch[kind].url)

export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 출시 알림 신청. */
export const signupSchema = z.object({
  email: z.string().trim().toLowerCase().min(1, '이메일을 적어 주세요.').max(120).pipe(z.email('이메일 주소를 다시 확인해 주세요.')),
  device: z.enum(storeKinds, '휴대폰 종류를 선택해 주세요.'),
  /** 광고성 정보 수신. 고르지 않아도 신청할 수 있다. */
  marketing: z.boolean(),
  agreed: z.literal(true, '만 14세 이상인지 확인하고 개인정보 수집·이용에 동의해 주세요.'),
})
export type SignupInput = z.infer<typeof signupSchema>
/** 다시 열었을 때 보여 주는 신청. */
export type SignupView = Omit<SignupInput, 'agreed'>

/** 확인하고 취소하는 열쇠. 신청한 사람만 갖고 있다. */
export const signupToken = z.string().regex(/^[A-Za-z0-9_-]{32,64}$/)
