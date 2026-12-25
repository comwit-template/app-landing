// 주머니 사진 위에 자리를 그려 본다. 사진을 바꾸거나 src/lib/sample-site/scene.ts 의 숫자를 고친 뒤 확인한다.
//   node scripts/scene-check.mjs [결과 폴더]
// 노란 줄이 주머니 입구(휴대폰이 가려지기 시작하는 곳), 흰 세로줄이 주머니 양 끝, 빨간 네모가 상표 글씨 자리다.
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'
import { tall, wide } from '../src/lib/sample-site/scene.ts'

const out = process.argv[2] ?? '.agents/state/scene'
mkdirSync(out, { recursive: true })
for (const [name, { photo, rim, left, right, label }] of Object.entries({ wide, tall })) {
  const { width: w, height: h } = await sharp(`public${photo.url}`).metadata()
  if (w !== photo.width || h !== photo.height)
    console.log(`${name}: 사진은 ${w}×${h}인데 scene.ts 에는 ${photo.width}×${photo.height}로 적혀 있습니다.`)
  const x = (n) => (w * n) / 100
  const y = (n) => (h * n) / 100
  // 가운데 높이를 지나는 이차 곡선의 조절점.
  const bend = 2 * rim[1] - (rim[0] + rim[2]) / 2
  const labelWidth = x(label.width)
  const ruler = Array.from({ length: 19 }, (_, i) => (i + 1) * 5)
    .map((n) => `<text x="6" y="${y(n)}" fill="#fff" font-size="${h / 60}">${n}</text><text x="${x(n)}" y="${h / 50}" fill="#fff" font-size="${h / 60}">${n}</text>`)
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${ruler}
<path d="M${x(left)} ${y(rim[0])} Q${x((left + right) / 2)} ${y(bend)} ${x(right)} ${y(rim[2])}" fill="none" stroke="#ffd400" stroke-width="3"/>
<path d="M${x(left)} 0V${h}M${x(right)} 0V${h}" stroke="#fff" stroke-width="1.5" stroke-dasharray="8 8"/>
<rect x="${x(label.x) - labelWidth / 2}" y="${y(label.y) - labelWidth / 5}" width="${labelWidth}" height="${labelWidth / 2.5}" transform="rotate(${label.turn} ${x(label.x)} ${y(label.y)})" fill="none" stroke="#ff3b30" stroke-width="3"/></svg>`
  await sharp(`public${photo.url}`).composite([{ input: Buffer.from(svg) }]).png().toFile(`${out}/${name}.png`)
  console.log(`${out}/${name}.png`)
}
