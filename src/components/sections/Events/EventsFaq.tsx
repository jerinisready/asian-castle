import type { FaqContent } from '../../../data/types'
import { claimMark, shown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Events.module.css'

interface EventsFaqProps {
  content: FaqContent
}

/** Questions and answers. The same text is written into the page's FAQPage JSON-LD at build time. */
export function EventsFaq({ content }: EventsFaqProps) {
  return (
    <Section tone="surface" aria-label={content.title} data-print="hide">
      <Container width="narrow" className={styles.stack}>
        <div>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 className={cx('type-headline-lg', styles.title)}>{content.title}</h2>
        </div>
        <div className={styles.faq}>
          {shown(content.items).map((item) => (
            <details key={item.question} className={styles.question} {...claimMark(item)}>
              <summary className={cx('type-headline-sm', styles.summary)}>{item.question}</summary>
              <p className={cx('type-body-md', styles.muted, styles.answer)}>{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}
