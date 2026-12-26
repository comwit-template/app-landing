import type { Scene, SiteContent } from '@/lib/site'

/**
 * 주머니 사진과 그 위의 자리. 숫자는 사진 크기의 % 다.
 * 사진을 새로 만들면 여기 숫자를 맞춘다: `node scripts/scene-check.mjs` 가 자리를 사진 위에 그려 준다.
 */

/** PC 4:3. 주머니에서 휴대폰이 올라올 때 셔츠 위쪽까지 보여야 해서 화면보다 높다. */
export const wide: Scene = {
  photo: { url: '/site/pocket-wide.webp', width: 1600, height: 1200, thumb: '/site/pocket-wide-s.webp' },
  rim: [58.46, 58.42, 58.38],
  left: 41.9,
  right: 83.5,
  label: { x: 61.9, y: 79, width: 14.6, turn: 0 },
}

/** 휴대폰 9:16. 주머니가 아래 절반에 온다. */
export const tall: Scene = {
  photo: { url: '/site/pocket-tall.webp', width: 1080, height: 1920, thumb: '/site/pocket-tall-s.webp' },
  rim: [66.19, 66.19, 66.19],
  left: 15.3,
  right: 84.1,
  label: { x: 50.2, y: 74.5, width: 27, turn: 0 },
}

/** 화면 자리가 투명한 휴대폰 사진. 없으면 테두리를 화면에서 그린다. */
export const frame: SiteContent['hero']['frame'] = {
  photo: { url: '/site/phone.webp', width: 900, height: 1890, thumb: '/site/phone-s.webp' },
  screen: { x: 3.79, y: 1.87, width: 92.42, height: 96.26 },
}
