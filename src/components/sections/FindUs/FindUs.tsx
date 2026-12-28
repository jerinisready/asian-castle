import type { FindUsContent, SiteInfo, VisitContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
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
  return (
    <Section id={id} tone="low" borders="top" aria-labelledby={`${id}-title`}>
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
              <div key={row.label} className={styles.row}>
                <dt className="type-body-md">{row.label}</dt>
                <dd className={cx('type-body-md', 'type-numeric')}>{row.hours}</dd>
              </div>
            ))}
          </dl>
          <p className={cx('type-body-md', styles.parking)}>
            <Icon name={visit.parking.icon} size="md" tone="accent" />
            <span>{visit.parking.text}</span>
          </p>
          <ButtonLink href={content.action.href}>
            <Icon name={content.action.icon} size="md" tone="accent" />
            <span>{content.action.label}</span>
          </ButtonLink>
        </div>
        <ClickMap content={visit.map} addressLines={site.addressLines} />
      </Container>
    </Section>
  )
}
