'use client'

import Link from 'next/link'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { fullDayLabel, siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { SiteFooter, useContent } from '@/services/app/_components'

/** 관리자에서 고친 회사, 담당자, 날짜가 그대로 들어간다. */
export default function Privacy() {
  const { app, contact, notify } = useContent()
  const until = fullDayLabel(notify.deleteAfter)
  const diary = {
    title: '한 줄 일기 체험',
    body: ['여기서 쓴 일기는 이 브라우저에만 저장합니다. 출시 알림을 신청할 때도 일기 내용은 전송하지 않습니다.'],
  }
  const parts = sampleSite ? [
    {
      title: '출시 알림 신청 체험',
      body: [
        siteCopy.consent.sample,
        '이 브라우저에 이메일 주소와 휴대폰 종류, 광고성 정보 수신 동의 여부를 저장합니다. 출시 알림에서 신청 내역을 확인하거나 수정할 수 있습니다.',
        '신청을 취소하면 이 브라우저에서 이메일과 신청 정보를 즉시 삭제합니다.',
      ],
    },
    diary,
  ] : [
    {
      title: '개인정보 수집·이용',
      body: [
        `${contact.company}(이하 ‘회사’)는 ${app.name} 출시 알림을 신청한 분의 이메일 주소와 휴대폰 종류(${siteCopy.stores.ios.device}, ${siteCopy.stores.android.device})를 수집합니다. 출시일에 휴대폰에 맞는 앱 다운로드 링크를 이메일로 한 번 보내기 위해 사용합니다.`,
        '새 기능과 이벤트 소식은 광고성 정보 수신에 따로 동의한 분에게만 보냅니다. 동의하지 않아도 출시 알림을 받을 수 있습니다.',
        '만 14세 이상만 신청할 수 있습니다.',
      ],
    },
    diary,
    {
      title: '보유 기간과 삭제',
      body: [`${until}까지 신청 정보를 보관하고 그 이후에는 모두 삭제합니다. 그 전에 신청을 취소하면 즉시 삭제합니다. 삭제한 정보는 복구할 수 없습니다.`],
    },
    {
      title: '제3자 제공과 처리 위탁',
      body: ['회사는 다른 회사에 개인정보를 제공하지 않습니다. 컴윗 클라우드에서 사이트와 데이터베이스를 운영합니다. 위탁 업체가 바뀌면 이 페이지에서 미리 알립니다.'],
    },
    {
      title: '신청 내역 확인·수정·취소',
      body: ['신청한 브라우저에서 출시 알림을 다시 열면 신청 내역을 확인하거나 수정·취소할 수 있습니다. 다른 기기에서는 신청 확인 링크를 열거나 아래 이메일로 문의해 주세요.'],
    },
    {
      title: '개인정보 보호',
      body: ['회사는 주고받는 정보를 암호화합니다. 로그인한 관리자만 신청자 목록을 볼 수 있습니다.'],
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
        {sampleSite ? null : (
          <section className="mt-12">
            <h2 className="text-[19px] font-bold">개인정보 담당자</h2>
            <p className="mt-3 text-[17px] leading-[1.8]">
              {contact.company} {contact.manager}
              <br />
              <a href={`mailto:${contact.email}`} className="underline decoration-thread decoration-2 underline-offset-4">
                {contact.email}
              </a>
            </p>
          </section>
        )}
        <p className="mt-12 text-[17px] leading-[1.8]">
          개인정보 침해 상담은 개인정보침해신고센터(국번 없이 118)에서 받을 수 있습니다.
        </p>
      </main>
      <SiteFooter />
    </div>
  )
}
