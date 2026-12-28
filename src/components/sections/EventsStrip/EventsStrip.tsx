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

/** A quiet strip for weddings and large orders: one line of proof and one link. */
export function EventsStrip({ id, content }: EventsStripProps) {
  return (
    <Section id={id} tone="surface" aria-labelledby={`${id}-title`}>
      <Container width="narrow" className={styles.inner}>
        <Eyebrow icon={content.eyebrow.icon} iconSize="md">
          {content.eyebrow.label}
        </Eyebrow>
        <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
          {content.title}
        </h2>
        <span className="gold-rule" aria-hidden="true" />
        <p className={cx('type-body-lg', styles.text)}>{content.text}</p>
        <ButtonLink href={content.action.href} variant="secondary">
          <Icon name={content.action.icon} size="md" tone="accent" />
          <span>{content.action.label}</span>
        </ButtonLink>
      </Container>
    </Section>
  )
}
