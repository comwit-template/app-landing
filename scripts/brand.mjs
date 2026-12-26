// docs/brand 의 그림 두 장을 찍어 공유 이미지(public/og.png)와 아이콘을 만든다: node scripts/brand.mjs
// 크롬이 다른 곳에 있으면 CHROME=<실행 파일> 로 알려 준다.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { wide } from '../src/lib/sample-site/scene.ts'

const chrome = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((file) => file && existsSync(file))
if (!chrome) throw new Error('크롬을 찾지 못했습니다. CHROME=<크롬 실행 파일> 을 앞에 붙여 다시 실행해 주세요.')

const { rim, left, right, label } = wide
const middle = 2 * rim[1] - (rim[0] + rim[2]) / 2
const curve = Array.from({ length: 13 }, (_, index) => {
  const t = index / 12
  const y = rim[0] * (1 - t) ** 2 + 2 * middle * t * (1 - t) + rim[2] * t * t
  return `${left + (right - left) * t}% ${y}%`
})
const scene = `--rim:${rim[1] / 100};--center:${(left + right) / 200};--label-x:${label.x}%;--label-y:${label.y}%;--label-width:${label.width}%;--label-turn:${label.turn}deg;--rim-path:polygon(0% ${rim[0]}%,${curve.join(',')},100% ${rim[2]}%,100% 100%,0% 100%);`

mkdirSync('.agents/state', { recursive: true })
function shoot(name, width, height) {
  const page = `docs/brand/.${name}.html`
  const file = `.agents/state/${name}.png`
  writeFileSync(page, readFileSync(`docs/brand/${name}.html`, 'utf8').replace('/*scene*/', scene))
  try {
    execFileSync(chrome, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', '--virtual-time-budget=4000', `--window-size=${width},${height}`, `--screenshot=${resolve(file)}`, pathToFileURL(resolve(page)).href], { stdio: 'ignore' })
  } finally {
    rmSync(page, { force: true })
  }
  return file
}
await sharp(shoot('og', 1200, 630)).extract({ left: 0, top: 0, width: 1200, height: 630 }).png({ palette: true, quality: 92, effort: 10 }).toFile('public/og.png')
const icon = shoot('icon', 1024, 1024)
execFileSync(process.execPath, ['scripts/brand-icons.mjs', icon], { stdio: 'inherit' })
console.log('공유 이미지를 만들었습니다.')
