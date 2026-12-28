import type { EventsStripContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './EventsStrip.module.css'

interface EventsStripProps {
  id: string
  content: EventsStripContent
}

/** Weddings and large orders: a banana-leaf meal, the number that makes the case, and one way to ask. */
export function EventsStrip({ id, content }: EventsStripProps) {
  return (
    <Section id={id} tone="surface" spacing="xl" aria-labelledby={`${id}-title`}>
      <Container className={styles.band}>
        <div className={styles.copy}>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
          <p className={styles.proof}>
            <span className={cx('type-display-hero', styles.figure)}>{content.figure}</span>
            <span className={cx('type-body-md', styles.text)}>{content.figureLabel}</span>
          </p>
          <span className="gold-rule" aria-hidden="true" />
          <p className={cx('type-body-lg', styles.text)}>{content.text}</p>
          <ButtonLink href={content.action.href}>
            <Icon name={content.action.icon} size="md" tone="accent" />
            <span>{content.action.label}</span>
          </ButtonLink>
        </div>
        <div className={cx(styles.frame, 'slow-drift')}>
          <img src={content.image.src} alt={content.image.alt} loading="lazy" decoding="async" className={styles.photo} />
        </div>
      </Container>
    </Section>
  )
}
