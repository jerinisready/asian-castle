import type { FindUsContent, SiteInfo, VisitContent } from '../../../data/types'
import { ui } from '../../../data/ui'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import { tradingNow } from '../../../utils/booking'
import { cx } from '../../../utils/cx'
import { Button } from '../../ui/Button/Button'
import { PhoneReveal } from '../../ui/PhoneReveal/PhoneReveal'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { ClickMap } from '../Visit/ClickMap'
import styles from './FindUs.module.css'

interface FindUsProps {
  id: string
  content: FindUsContent
  visit: VisitContent
  site: SiteInfo
  hours: { open: boolean; timeLabel: string }
}

/** Hours with the live status, parking and a click-to-load map, with one link to the Visit page. */
export function FindUs({ id, content, visit, site, hours }: FindUsProps) {
  const concierge = useConcierge()
  // The trading day: after midnight it is still the evening before.
  const weekday = new Date(`${tradingNow().date}T12:00:00Z`).getUTCDay()
  return (
    <Section id={id} tone="low" borders="top" spacing="xl" aria-labelledby={`${id}-title`}>
      <Container className={styles.grid}>
        <div className={styles.details}>
          <div>
            <Eyebrow icon={content.eyebrow.icon} iconSize="md">
              {content.eyebrow.label}
            </Eyebrow>
            <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
              {content.title}
            </h2>
            <span className="gold-rule" aria-hidden="true" />
          </div>
          <p className={cx('type-label-md', styles.status, hours.open && styles.statusOpen)} role="status">
            {hours.open && <span className="live-pulse" aria-hidden="true" />}
            {hours.open ? visit.status.open : visit.status.closed} · {hours.timeLabel}
          </p>
          <dl className={styles.hours}>
            {site.hoursTable.map((row) => (
              <div key={row.label} className={styles.row} aria-current={row.days?.includes(weekday) ? 'date' : undefined}>
                <dt className="type-body-md">{row.label}</dt>
                <dd className={cx('type-body-md', 'type-numeric')}>{row.hours}</dd>
              </div>
            ))}
          </dl>
          <p className={cx('type-body-md', styles.parking)}>
            <Icon name={visit.parking.icon} size="md" tone="accent" />
            <span>{visit.parking.text}</span>
          </p>
          {/* The three things a guest on the way needs: the route, a message, the number. */}
          <div className={styles.quick}>
            <ButtonLink href={site.parkingMapUrl} external>
              <Icon name={visit.directions.icon} size="md" tone="accent" />
              <span>{visit.directions.label}</span>
            </ButtonLink>
            <Button variant="whatsapp" onClick={() => concierge?.open('ask')}>
              <Icon name="chat" size="md" />
              <span>{ui.whatsapp}</span>
            </Button>
            <PhoneReveal label={visit.contact.call} variant="secondary" />
          </div>
          <a href={content.action.href} className={cx('type-label-md', styles.more)}>
            <span>{content.action.label}</span>
            <Icon name="arrow_forward" size="sm" />
          </a>
        </div>
        <ClickMap content={visit.map} addressLines={site.addressLines} />
      </Container>
    </Section>
  )
}
