'use client'

import { useSite } from '@/services/app/state/site'

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  const site = useSite((state) => ({ content: state.content.suspend() }))
  // 실제 모드로 바꿨는데 견본을 옮기지 않은 경우뿐이다. open-site 스킬의 순서를 지키면 나오지 않는다.
  if (!site.content.data)
    return (
      <main className="grid min-h-dvh place-items-center bg-paper px-8 text-center text-indigo">
        <h1 className="font-letter text-[26px]">곧 열어요</h1>
      </main>
    )
  return children
}
