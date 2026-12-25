import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'

/** 자리의 비율은 부모가 정한다. 같은 비율로 만든 사진이라 잘리지 않는다. */
export function Picture({
  photo,
  alt,
  sizes,
  className,
}: {
  photo: ImageAsset
  alt: string
  sizes: string
  className?: string
}) {
  const small = Math.round((720 * photo.width) / Math.max(photo.width, photo.height))
  return (
    <img
      src={photo.url}
      srcSet={photo.thumb ? `${photo.thumb} ${small}w, ${photo.url} ${photo.width}w` : undefined}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn('block size-full object-cover', className)}
    />
  )
}
