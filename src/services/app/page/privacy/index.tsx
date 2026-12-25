'use client'

import Link from 'next/link'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { fullDayLabel, siteCopy } from '@/lib/site'
import { SiteFooter, useContent } from '@/services/app/_components'

/** 관리자에서 고친 회사, 담당자, 날짜가 그대로 들어간다. */
export default function Privacy() {
  const { app, contact, notify } = useContent()
  const until = fullDayLabel(notify.deleteAfter)
  const parts: { title: string; body: string[] }[] = [
    {
      title: '받는 정보와 쓰는 곳',
      body: [
        `${contact.company}(이하 ‘회사’)는 ${app.name} 출시 알림을 신청한 분의 이메일 주소와 쓰는 휴대폰(${siteCopy.stores.ios.device}, ${siteCopy.stores.android.device})을 받아요. 나오는 날 받는 주소를 보내는 데에만 써요.`,
        '새 기능과 이벤트 소식은 따로 동의한 분에게만 보내요. 동의하지 않아도 출시 알림은 받을 수 있어요.',
        '만 14세가 되지 않은 분의 신청은 받지 않아요.',
      ],
    },
    {
      title: '휴대폰 화면에 써 본 글',
      body: ['이 사이트에서 써 본 글은 지금 쓰는 브라우저에만 저장해요. 회사로 보내지 않고, 출시 알림을 신청할 때도 함께 보내지 않아요.'],
    },
    {
      title: '갖고 있는 기간과 지우는 방법',
      body: [`${until}이 지나면 신청한 정보를 모두 지워요. 그 전에 신청을 취소하면 바로 지워요. 지운 정보는 되살릴 수 없어요.`],
    },
    {
      title: '다른 곳에 맡기거나 주는지',
      body: ['다른 회사에 정보를 주지 않아요. 사이트와 데이터베이스는 컴윗 클라우드에서 운영해요. 맡기는 곳이 바뀌면 이 페이지에 먼저 알려요.'],
    },
    {
      title: '확인하고 취소하는 방법',
      body: ['신청한 브라우저에서 출시 알림을 다시 열면 신청 내용을 확인하고 고치거나 취소할 수 있어요. 다른 기기에서 하려면 아래 이메일로 알려 주세요.'],
    },
    {
      title: '안전하게 지키는 방법',
      body: ['주고받는 정보는 암호화해서 보내고, 신청 목록은 로그인한 관리자만 볼 수 있어요.'],
    },
  ]
  return (
    <div className="bg-paper text-indigo [word-break:keep-all] [overflow-wrap:break-word]">
      <main className="mx-auto max-w-[760px] px-5 pt-6 pb-28 sm:pt-10">
        <Link href="/" className="-ml-1 inline-flex min-h-12 items-center gap-2 text-[16px] font-semibold">
          <ArrowLeftIcon className="size-5" />
          {app.name}
        </Link>
        <h1 className="mt-10 font-letter text-[34px] leading-[1.3] font-medium tracking-[-0.035em] sm:text-[48px]">
          개인정보 처리방침
        </h1>
        {parts.map((part) => (
          <section key={part.title} className="mt-12">
            <h2 className="text-[19px] font-bold">{part.title}</h2>
            {part.body.map((text) => (
              <p key={text} className="mt-3 text-[17px] leading-[1.8]">
                {text}
              </p>
            ))}
          </section>
        ))}
        <section className="mt-12">
          <h2 className="text-[19px] font-bold">개인정보 담당자</h2>
          <p className="mt-3 text-[17px] leading-[1.8]">
            {contact.company} {contact.manager}
            <br />
            <a href={`mailto:${contact.email}`} className="underline decoration-thread decoration-2 underline-offset-4">
              {contact.email}
            </a>
          </p>
          <p className="mt-3 text-[17px] leading-[1.8]">
            도움이 더 필요하면 개인정보침해신고센터(국번 없이 118)에 상담할 수 있어요.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
