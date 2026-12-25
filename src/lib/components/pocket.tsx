import type { CSSProperties } from 'react'
import type { ImageAsset } from '@/lib/image'
import type { Scene } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './pocket.module.css'

/**
 * 주머니 사진 한 장을 두 겹으로 쓴다. 뒤에는 그대로, 앞에는 주머니 입구 아래만 남겨 얹고,
 * 그 사이에 넣은 것이 주머니에 들어간 것처럼 보인다. 같은 사진이라 두 겹이 어긋나지 않는다.
 */

const POINTS = 12

/** 주머니 입구를 지나는 곡선. 주머니 바깥은 양 끝 높이를 그대로 잇는다. */
export function rimPath({ rim: [start, middle, end], left, right }: Pick<Scene, 'rim' | 'left' | 'right'>) {
  const curve = Array.from({ length: POINTS + 1 }, (_, index) => {
    const t = index / POINTS
    // 세 높이를 모두 지나는 이차 곡선.
    const y = start * (1 - t) * (1 - 2 * t) + middle * 4 * t * (1 - t) + end * t * (2 * t - 1)
    return `${(left + (right - left) * t).toFixed(2)}% ${y.toFixed(2)}%`
  })
  return `polygon(0% ${start}%, ${curve.join(', ')}, 100% ${end}%, 100% 100%, 0% 100%)`
}

/** 자리를 CSS 변수로 넘긴다. PC와 휴대폰 사진을 함께 쓰는 화면은 앞에 이름을 붙여 둘 다 넘긴다. */
export function sceneVars(scene: Scene, prefix = ''): CSSProperties {
  const { rim, left, right, label } = scene
  return Object.fromEntries(
    Object.entries({
      'rim-path': rimPath(scene),
      rim: rim[1] / 100,
      center: (left + right) / 200,
      'label-x': `${label.x}%`,
      'label-y': `${label.y}%`,
      'label-width': `${label.width}%`,
      'label-turn': `${label.turn}deg`,
    }).map(([name, value]) => [`--${prefix}${name}`, value]),
  )
}

export function Fabric({
  photo,
  tall,
  front,
  lazy,
}: {
  photo: ImageAsset
  /** 세로 화면에서 쓰는 사진. */
  tall?: ImageAsset
  /** 주머니 입구 아래만 남긴다. */
  front?: boolean
  lazy?: boolean
}) {
  const base = tall ?? photo
  return (
    <picture>
      {tall ? (
        <source media="(min-aspect-ratio: 1/1)" srcSet={photo.url} width={photo.width} height={photo.height} />
      ) : null}
      <img
        src={base.url}
        width={base.width}
        height={base.height}
        alt=""
        loading={lazy ? 'lazy' : 'eager'}
        fetchPriority={lazy || front ? undefined : 'high'}
        draggable={false}
        className={cn(styles.fabric, front && styles.front)}
      />
    </picture>
  )
}

/** 천 상표에 새긴 이름. 글자 수에 맞춰 크기가 정해진다. */
export function PocketLabel({ children }: { children: string }) {
  return (
    <span className={styles.label} style={{ '--length': Math.max(children.length, 8) } as CSSProperties}>
      <span>{children}</span>
    </span>
  )
}
