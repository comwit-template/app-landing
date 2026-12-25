'use client'


import { cn } from '@/lib/utils'
import styles from './phone.module.css'

/** 밑줄 대신 바느질 땀. 글자를 하나 쓸 때마다 한 땀씩 실이 지나간다. */
export function Thread({ total, sewn, className }: { total: number; sewn: number; className?: string }) {
  return (
    <span className={cn(styles.thread, className)} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <i key={index} data-sewn={index < sewn} />
      ))}
    </span>
  )
}
