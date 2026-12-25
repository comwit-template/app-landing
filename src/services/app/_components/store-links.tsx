'use client'

import Link from 'next/link'
import { openStores, siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/**
 * 주소를 넣은 스토어만 나온다. 앱스토어가 앞에 오고, 배지는 받은 그림 그대로 같은 높이로 놓는다.
 * 배지 규칙은 docs/stores.md 에 있다.
 */
export function StoreLinks({ className }: { className?: string }) {
  const content = useContent()
  const kinds = openStores(content)
  if (!kinds.length) return null
  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {kinds.map((kind) => {
        const { url, badge } = content.launch[kind]
        const { link } = siteCopy.stores[kind]
        return (
          <li key={kind}>
            <Link href={url} prefetch={false} target="_blank" rel="noopener noreferrer" className="block">
              {badge ? (
                <img src={badge.url} width={badge.width} height={badge.height} alt={link} className="h-12 w-auto" />
              ) : (
                <span className="grid min-h-12 place-items-center rounded-full bg-sheet px-6 text-[16px] font-semibold text-indigo">
                  {link}
                </span>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
