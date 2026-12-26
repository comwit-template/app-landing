/**
 * 앱마다 달라지는 낱말. 이름, 날짜, 소개처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 * 그런 내용은 `src/lib/sample-site/content.ts` 에 있다.
 */
export const siteCopy = {
  /** 구간 이름. 위쪽 메뉴와 관리자에 나온다. */
  sections: {
    moments: '쓰는 때',
    seasons: '계절',
    faq: '자주 묻는 질문',
    notify: '출시 알림',
  },
  /** 휴대폰 속 화면. */
  app: {
    tabs: { today: '오늘', week: '한 주', year: '한 해' },
    open: '휴대폰을 꺼내 한 줄 써 보기',
    save: '주머니에 넣기',
    saved: '넣었어요',
    blank: '기록 없음',
    ago: '지난해 오늘',
  },
  /** 스토어 주소를 넣기 전에는 이름만, 넣은 뒤에는 누르는 글자로 나온다. */
  stores: {
    ios: { name: 'App Store', device: '아이폰', link: 'App Store에서 받기' },
    android: { name: 'Google Play', device: '안드로이드', link: 'Google Play에서 받기' },
  },
  /** 개인정보 동의. 지우는 날짜는 관리자에서 정한 날이 나온다. */
  consent: {
    required: '만 14세 이상이며 개인정보 수집·이용에 동의합니다.',
    optional: '광고성 정보 수신에 동의합니다. (새 기능·이벤트 이메일)',
    rows: [
      ['수집 항목', '이메일 주소, 휴대폰 종류'],
      ['이용 목적', '출시 알림 이메일 1회 발송'],
    ],
    until: '보유 기한',
    note: '개인정보 수집·이용에 동의하지 않아도 페이지를 볼 수 있습니다. 출시 알림 신청에는 동의가 필요합니다.',
    sample: '입력한 정보는 이 브라우저에만 저장합니다. 실제 신청은 접수하지 않으며 이메일도 보내지 않습니다.',
  },
} as const
