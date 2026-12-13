import type { SiteInfo, VisitContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { telLink } from '../../../utils/links'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { ClickMap } from './ClickMap'
import styles from './Visit.module.css'
import { ui } from '../../../data/ui'

interface VisitProps {
  id: string
  content: VisitContent
  site: SiteInfo
  /** Live status from the shell: open now, and a label such as "Till 12:00 AM". */
  hours: { open: boolean; timeLabel: string }
  directionsUrl: string
  onAsk: () => void
}

/** Hours with the live status, address, parking, contact and a map that loads only on request. */
export function Visit({ id, content, site, hours, directionsUrl, onAsk }: VisitProps) {
  return (
    <Section id={id} tone="surface" aria-label={content.hours.title}>
      <Container className={styles.grid}>
        <div className={styles.details}>
          <section className={styles.block} aria-labelledby={`${id}-hours`}>
            <h2 id={`${id}-hours`} className={cx('type-label-eyebrow', styles.heading)}>
              <Icon name={content.hours.icon} size="md" tone="accent" />
              <span>{content.hours.title}</span>
            </h2>
            <p className={cx('type-label-md', styles.status, hours.open && styles.statusOpen)} role="status">
              <span className={styles.dot} aria-hidden="true" />
              <span>
                {hours.open ? content.status.open : content.status.closed} · {hours.timeLabel}
              </span>
            </p>
            <dl className={styles.hours}>
              {site.hoursTable.map((row) => (
                <div key={row.label} className={styles.hoursRow}>
                  <dt className="type-body-md">{row.label}</dt>
                  <dd className={cx('type-body-md', 'type-numeric')}>{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className={cx('type-label-sm', styles.muted)}>{content.hours.note}</p>
          </section>

          <section className={styles.block} aria-labelledby={`${id}-address`}>
            <h2 id={`${id}-address`} className={cx('type-label-eyebrow', styles.heading)}>
              <Icon name={content.address.icon} size="md" tone="accent" />
              <span>{content.address.title}</span>
            </h2>
            <address className={cx('type-body-md', styles.address)}>
              {site.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <ButtonLink href={directionsUrl} variant="secondary" external>
              <Icon name={content.directions.icon} size="md" tone="accent" />
              <span>{content.directions.label}</span>
            </ButtonLink>
          </section>

          <section className={styles.block} aria-labelledby={`${id}-parking`}>
            <h2 id={`${id}-parking`} className={cx('type-label-eyebrow', styles.heading)}>
              <Icon name={content.parking.icon} size="md" tone="accent" />
              <span>{content.parking.title}</span>
            </h2>
            <p className="type-body-md">{content.parking.text}</p>
          </section>

          <section className={styles.block} aria-labelledby={`${id}-contact`}>
            <h2 id={`${id}-contact`} className={cx('type-label-eyebrow', styles.heading)}>
              <Icon name={content.contact.icon} size="md" tone="accent" />
              <span>{content.contact.title}</span>
            </h2>
            <div className={styles.actions}>
              <ButtonLink href={telLink(site.phone.dial)}>
                <Icon name="call" size="md" tone="accent" />
                <span>{site.phone.display}</span>
              </ButtonLink>
              <Button variant="whatsapp" onClick={onAsk}>
                <Icon name="chat" size="md" />
                <span>{ui.whatsapp}</span>
              </Button>
            </div>
          </section>
        </div>

        <ClickMap content={content.map} addressLines={site.addressLines} />
      </Container>
    </Section>
  )
}
