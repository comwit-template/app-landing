/**
 * 앱마다 달라지는 낱말. 이름, 날짜, 소개처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 * 그런 내용은 `src/lib/sample-site/content.ts` 에 있다.
 */
export const siteCopy = {
  /** 구간 이름. 위쪽 메뉴와 관리자에 나온다. */
  sections: {
    moments: '쓰는 때',
    seasons: '계절',
    faq: '자주 묻는 것',
    notify: '출시 알림',
  },
  /** 휴대폰 속 화면. */
  app: {
    tabs: { today: '오늘', week: '한 주', year: '한 해' },
    open: '휴대폰을 꺼내 한 줄 써 보기',
    save: '주머니에 넣기',
    saved: '넣었어요',
    blank: '빈 날',
    ago: '지난해 오늘',
  },
  /** 스토어 주소를 넣기 전에는 이름만, 넣은 뒤에는 누르는 글자로 나온다. */
  stores: {
    ios: { name: 'App Store', device: '아이폰', link: 'App Store에서 받기' },
    android: { name: 'Google Play', device: '안드로이드', link: 'Google Play에서 받기' },
  },
  /** 개인정보 동의. 지우는 날짜는 관리자에서 정한 날이 나온다. */
  consent: {
    required: '만 14세 이상이고, 개인정보 수집에 동의해요',
    optional: '새 기능과 이벤트 소식(광고)도 받을게요',
    rows: [
      ['받는 정보', '이메일, 쓰는 휴대폰'],
      ['쓰는 곳', '나오는 날 받는 주소를 한 번 보내기'],
    ],
    until: '지우는 날',
    note: '동의하지 않아도 이 페이지는 모두 볼 수 있어요. 다만 알림은 보낼 수 없어요.',
  },
} as const
