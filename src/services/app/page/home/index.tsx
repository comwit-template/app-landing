'use client'

import type { SectionKind } from '@/lib/site'
import { SiteFooter, useContent } from '@/services/app/_components'
import { FaqSection } from './faq-section'
import { MomentsSection } from './moments-section'
import { NotifySection } from './notify'
import { SeasonsSection } from './seasons-section'
import { Stage } from './stage'
import { TopBar } from './top-bar'
import { useToday } from './use-today'

const views: Record<SectionKind, () => React.ReactNode> = {
  moments: MomentsSection,
  seasons: SeasonsSection,
  faq: FaqSection,
  notify: NotifySection,
}

/** `today` 는 서버가 본 한국 날짜다. 첫 화면의 글자가 서버와 브라우저에서 같게 한다. */
export default function Home({ today }: { today: string }) {
  const { sections } = useContent()
  const day = useToday(today)
  return (
    <div className="bg-paper font-sans text-indigo [word-break:keep-all] [overflow-wrap:break-word]">
      <TopBar />
      <main>
        <Stage today={day} />
        {sections
          .filter(({ on }) => on)
          .map(({ kind }) => {
            const View = views[kind]
            return (
              <section key={kind} id={kind} className="scroll-mt-14">
                <View />
              </section>
            )
          })}
      </main>
      <SiteFooter />
    </div>
  )
}
