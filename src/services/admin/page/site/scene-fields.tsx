'use client'

import type { Scene } from '@/lib/site'
import { Fabric, PocketLabel, sceneVars } from '@/lib/components/pocket'
import { PhotoField } from '@/services/admin/_components'
import { TextInput } from './fields'

/** 주머니 사진과 그 위의 자리. 숫자를 바꾸면 위 그림에서 바로 보인다. */
export function SceneFields({
  label,
  scene,
  mark,
  onChange,
}: {
  label: string
  scene: Scene
  mark: string
  onChange(scene: Scene): void
}) {
  const number = (value: string) => (value === '' ? 0 : Number(value))
  const cell = (name: string, value: number, change: (value: number) => Scene) => (
    <TextInput label={name} type="number" value={String(value)} onChange={(text) => onChange(change(number(text)))} />
  )
  const rim = (at: 0 | 1 | 2) => (value: number) => {
    const next: Scene['rim'] = [...scene.rim]
    next[at] = value
    return { ...scene, rim: next }
  }
  return (
    <div className="space-y-4">
      <p className="text-body-sm font-semibold">{label}</p>
      <div className="grid grid-cols-2 gap-4">
        <PhotoField
          label={label}
          image={scene.photo}
          shape={scene.photo.width > scene.photo.height ? 'wide' : 'screen'}
          onChange={(photo) => onChange({ ...scene, photo })}
        />
        <div
          className="relative overflow-hidden rounded-control bg-muted"
          style={{ ...sceneVars(scene), aspectRatio: `${scene.photo.width} / ${scene.photo.height}` }}
          role="img"
          aria-label="주머니 입구와 상표 자리"
        >
          <Fabric photo={scene.photo} />
          <div
            className="absolute rounded-control bg-foreground"
            style={{
              left: `${scene.left + (scene.right - scene.left) * 0.18}%`,
              width: `${(scene.right - scene.left) * 0.64}%`,
              top: `${scene.rim[1] - 22}%`,
              height: '32%',
            }}
          />
          <Fabric photo={scene.photo} front />
          <PocketLabel>{mark}</PocketLabel>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cell('입구 왼쪽 높이', scene.rim[0], rim(0))}
        {cell('입구 가운데 높이', scene.rim[1], rim(1))}
        {cell('입구 오른쪽 높이', scene.rim[2], rim(2))}
        {cell('주머니 왼쪽 끝', scene.left, (left) => ({ ...scene, left }))}
        {cell('주머니 오른쪽 끝', scene.right, (right) => ({ ...scene, right }))}
        {cell('상표 가로 자리', scene.label.x, (x) => ({ ...scene, label: { ...scene.label, x } }))}
        {cell('상표 높이', scene.label.y, (y) => ({ ...scene, label: { ...scene.label, y } }))}
        {cell('상표 폭', scene.label.width, (width) => ({ ...scene, label: { ...scene.label, width } }))}
        {cell('상표 기울기', scene.label.turn, (turn) => ({ ...scene, label: { ...scene.label, turn } }))}
      </div>
    </div>
  )
}
