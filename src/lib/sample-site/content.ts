import type { ImageAsset } from '@/lib/image'
import type { SiteContent } from '@/lib/site'
import { frame, tall, wide } from './scene'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 사이트이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 앱, 회사, 날짜, 글은 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 * 내려받은 수, 별점, 상, 언론 이름은 실제로 받은 것만 넣는다.
 */

/** `public/site/` 의 사진. 목록과 관리자에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, width: number, height: number): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
/** 쓰는 때 4:5, 계절 3:4. */
const moment = (name: string) => photo(`moment-${name}`, 1120, 1400)
const season = (name: string) => photo(`season-${name}`, 1080, 1440)

export const content: SiteContent = {
  app: { name: '포켓데이', mark: 'Pocket Day' },
  hero: { title: '하루를 한 줄로\n주머니에 넣어 두세요', wide, tall, frame },
  launch: {
    date: '2027-03-02',
    price: '무료',
    ios: { url: '', badge: null },
    android: { url: '', badge: null },
  },
  demo: {
    question: '오늘, 뭐가 남았어요?',
    placeholder: '한 줄만 적어 보세요',
    today: {
      title: '오늘은 한 줄이면 돼요',
      body: '휴대폰을 눌러 직접 써 보세요. 쓴 글은 이 브라우저에만 남아요.',
    },
    week: {
      title: '일곱 줄이 모여 한 주',
      body: '지난 이레를 한눈에 읽어요. 못 쓴 날은 빈 날로 둬요.',
    },
    year: {
      title: '한 땀씩, 한 해',
      body: '쓴 날마다 실이 한 땀 지나가요. 아무 날이나 눌러 그날의 한 줄을 꺼내 보세요.',
    },
    lines: [
      '버스에서 앉았다. 그걸로 됐다.',
      '점심에 먹은 김치볶음밥이 유난히 맛있었다.',
      '우산을 두고 와서 모르는 분과 같이 썼다.',
      '엄마가 반찬을 또 보냈다. 냉장고가 든든하다.',
      '발표가 끝났다. 목소리가 조금 떨렸다.',
      '집에 오는 길에 한 정거장 먼저 내렸다.',
      '책을 세 쪽 읽고 잠들었다.',
      '셔츠 단추를 다시 달았다.',
      '친구가 보낸 사진 때문에 지하철에서 웃음을 참았다.',
      '커피를 쏟았는데 아무도 화내지 않았다.',
      '빨래에서 햇볕 냄새가 났다.',
      '하루 종일 말이 없었다. 나쁘지 않았다.',
      '처음 가 본 빵집에서 마지막 하나를 샀다.',
      '미루던 전화를 했다. 삼 분이면 되는 일이었다.',
      '창문을 열고 잤다.',
      '옆집 강아지가 나를 알아본다.',
      '일이 밀려서 저녁을 늦게 먹었다.',
      '사진첩을 정리하다 한 시간이 갔다.',
      '오늘은 그냥 일찍 눕는다.',
      '동생이 먼저 연락했다.',
      '새 신발이 아직 딱딱하다.',
      '계단으로 올라왔다. 숨이 찼다.',
      '아무 일도 없어서 좋았다.',
      '좋아하던 가게가 문을 닫았다.',
      '달이 커서 한참 봤다.',
      '주머니에서 만 원이 나왔다.',
    ],
  },
  moments: {
    title: '이럴 때 한 줄',
    items: [
      { time: '07:40', place: '버스 정류장', line: '버스 두 대가 연달아 왔다.', photo: moment('bus-stop') },
      { time: '12:50', place: '점심 뒤 골목', line: '국숫집에서 면을 더 주셨다.', photo: moment('alley') },
      { time: '15:20', place: '회사 계단', line: '계단에서 잠깐 바람을 쐬었다.', photo: moment('stairs') },
      { time: '18:30', place: '집 가는 길', line: '귤 한 봉지가 제일 무거웠다.', photo: moment('groceries') },
      { time: '21:10', place: '빨래방', line: '건조기가 도는 동안 가만히 있었다.', photo: moment('laundry') },
      { time: '23:40', place: '자기 전', line: '불 끄기 전에 이것만 적는다.', photo: moment('bedside') },
    ],
  },
  seasons: {
    title: '계절마다 주머니에서 나온 것',
    body: '일 년 뒤 같은 날이 오면 그때 쓴 한 줄이 먼저 보여요.',
    items: [
      { month: '4월', line: '꽃잎 한 장이 주머니에 들어 있었다.', photo: season('spring') },
      { month: '7월', line: '모래는 털어도 자꾸 나온다.', photo: season('summer') },
      { month: '10월', line: '은행잎을 하나 주워 넣었다.', photo: season('autumn') },
      { month: '1월', line: '손난로가 아직 조금 따뜻하다.', photo: season('winter') },
    ],
  },
  faq: {
    items: [
      { question: '하루에 한 줄만 쓸 수 있나요?', answer: '네, 마흔 자까지 써요. 쓴 글은 언제든 고칠 수 있어요.' },
      { question: '못 쓴 날은 어떻게 되나요?', answer: '빈 날로 남아요. 며칠을 이어 썼는지 세지 않고, 쓰라고 재촉하는 알림도 보내지 않아요.' },
      { question: '쓴 글은 어디에 저장되나요?', answer: '내 휴대폰 안에만 저장해요. 다른 사람이 볼 수 있는 화면은 없어요.' },
      { question: '휴대폰을 바꾸면 어떻게 하나요?', answer: '쓴 글을 파일 하나로 내보낸 다음 새 휴대폰에서 불러와요.' },
      { question: '얼마인가요?', answer: '무료예요. 광고도 넣지 않아요.' },
      { question: '여기서 써 본 글도 앱에 들어가나요?', answer: '아니요. 여기서 쓴 글은 지금 보고 있는 브라우저에만 남아요. 휴대폰 화면의 ‘지우기’를 누르면 바로 사라져요.' },
    ],
  },
  notify: {
    title: '나오는 날 알려 드릴게요',
    note: '받는 주소를 메일로 한 번 보내 드려요.',
    until: '2027-03-01',
    deleteAfter: '2027-04-30',
  },
  contact: { company: '포켓데이', email: 'hello@example.com', manager: '○○○' },
  share: {
    title: '포켓데이, 하루를 한 줄로',
    description: '하루를 한 줄로 적어 주머니에 넣어 두는 일기 앱. 3월 2일에 나와요.',
    image: { url: '/og.png', width: 1200, height: 630 },
  },
  sections: [
    { kind: 'moments', on: true },
    { kind: 'seasons', on: true },
    { kind: 'faq', on: true },
    { kind: 'notify', on: true },
  ],
}
