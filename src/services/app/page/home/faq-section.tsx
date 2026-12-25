'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/lib/components/ui/accordion'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from './sections.module.css'

export function FaqSection() {
  const { faq } = useContent()
  return (
    <div className={styles.faq}>
      <h2 className={styles.title}>{siteCopy.sections.faq}</h2>
      <Accordion type="single" collapsible>
        {faq.items.map((item) => (
          <AccordionItem key={item.question} value={item.question} className={styles.item}>
            <AccordionTrigger className={styles.question}>{item.question}</AccordionTrigger>
            <AccordionContent className={styles.answer}>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
