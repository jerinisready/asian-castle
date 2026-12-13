import { useState } from 'react'
import type { HeroContent, SeasonalMoment } from '../../../data/types'
import { claimMark, isShown, shown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { LanternGlints } from '../../effects/LanternGlints/LanternGlints'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Chip } from '../../ui/Chip/Chip'
import { CoverImage } from '../../ui/CoverImage/CoverImage'
import { Icon } from '../../ui/Icon/Icon'
import { SeasonalMark } from '../../ui/SeasonalMark/SeasonalMark'
import { useSnap } from '../../ui/Section/SnapContext'
import styles from './Hero.module.css'

/** What the hour and the season have to say. Every part is optional and silent when missing. */
export interface HeroMoment {
  /** One short line for this hour. */
  line?: string
  /** For visitors in another time zone: the time in Sharjah. */
  here?: string
  season?: { moment: SeasonalMoment; iftar?: string }
}

interface HeroProps {
  id: string
  content: HeroContent
  /** Live open state in Sharjah time. Omit to show the open look without a time. */
  /** Homepage view: headline, status and two actions only. Metrics, parking, WhatsApp and partners move to their pages. */
  compact?: boolean
  moment?: HeroMoment
  hours?: { open: boolean; late: boolean; timeLabel: string }
}

/** Chapter 1 — Arrival. Narrative, key facts and actions beside the arched dining-room portal. */
/** The arrival choreography plays on the first visit to the page only, not when coming back to it. */
let introPlayed = false

export function Hero({ id, content, hours, compact = false, moment }: HeroProps) {
  const snap = useSnap()
  const [intro] = useState(() => {
    const first = !introPlayed
    introPlayed = true
    return first
  })
  const concierge = useConcierge()
  const { pill, headline, metrics, parking, partners, showcase, rating } = content

  return (
    <section id={id} className={cx(styles.hero, snap && styles.snap, intro && styles.intro)} aria-labelledby={`${id}-title`}>
      <div className={styles.fade} aria-hidden="true" />
      <div className={styles.glowBurgundy} aria-hidden="true" />
      <div className={styles.glowBrass} aria-hidden="true" />

      <div className={styles.grid}>
        <div className={styles.story}>
          <p className={styles.pill}>
            <Icon name={pill.icon} size="md" tone="accent" />
            <span className={cx('type-label-eyebrow', styles.pillText, styles.pillLong)}>{pill.label}</span>
            <span className={cx('type-label-eyebrow', styles.pillText, styles.pillShort)}>{content.pillShort}</span>
          </p>

          <div className={styles.headline}>
            <h1 id={`${id}-title`} className={cx('type-display-hero', styles.title)}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{headline.lead}</span>
              </span>
              <span className={cx(styles.line, styles.titleAccent)}>
                <span className={styles.lineInner}>{headline.accent}</span>
              </span>
            </h1>
            <div className={styles.rule} aria-hidden="true" />
          </div>

          <p className={cx('type-body-lg', styles.description)}>{content.description}</p>

          {(moment?.line || moment?.season) && (
            <div className={styles.moment}>
              {moment.line && (
                <p className={cx('type-label-md', styles.momentLine)}>
                  <Icon name="schedule" size="sm" tone="accent" />
                  <span>
                    {moment.line}
                    {moment.here && <span className={styles.here}> · {moment.here}</span>}
                  </span>
                </p>
              )}
              {moment.season && (
                <p className={cx('type-label-md', styles.season)}>
                  <SeasonalMark mark={moment.season.moment.mark} />
                  <span>
                    {moment.season.moment.greeting}
                    {moment.season.iftar && <span className={styles.here}> {moment.season.iftar}.</span>}
                    {moment.season.moment.offer && <span className={styles.here}> {moment.season.moment.offer}</span>}
                    {moment.season.moment.hours && <span className={styles.here}> {moment.season.moment.hours}</span>}
                  </span>
                </p>
              )}
            </div>
          )}

          {!compact && (
          <ul className={styles.metrics}>
            {shown(metrics).map((metric) => (
              <li key={metric.label} className={styles.metric} {...claimMark(metric)}>
                <span className={styles.metricIcon}>
                  <Icon name={metric.icon} size="lg" tone="accent" />
                </span>
                <span className={styles.metricText}>
                  <span className={cx('type-headline-sm', styles.metricValue)}>{metric.value}</span>
                  <span className={cx('type-label-sm', styles.metricLabel)}>{metric.label}</span>
                </span>
              </li>
            ))}
            {isShown(parking) && (
              <li className={styles.parkingItem} {...claimMark(parking)}>
                <a href={parking.href} target="_blank" rel="noopener noreferrer" className={styles.parking}>
                  <span className={styles.parkingMain}>
                    <span className={cx(styles.metricIcon, styles.parkingIcon)}>
                      <Icon name={parking.icon} size="md" tone="accent" />
                    </span>
                    <span className={styles.metricText}>
                      <span className={cx('type-label-sm', styles.parkingTitle)}>{parking.title}</span>
                      <span className={cx('type-label-sm', styles.metricLabel)}>{parking.subtitle}</span>
                    </span>
                  </span>
                  <span className={cx('type-label-sm', styles.navigate)}>
                    <span>{parking.action.label}</span>
                    <Icon name={parking.action.icon} size="xs" />
                  </span>
                </a>
              </li>
            )}
          </ul>
          )}

          <div className={styles.actions}>
            <ButtonLink href={content.reserveAction.href} size="lg" className={styles.reserveButton}>
              <Icon name={content.reserveAction.icon} size="lg" tone="accent" className={styles.reserveIcon} />
              <span>{content.reserveAction.label}</span>
              <Icon name="arrow_forward" size="md" />
            </ButtonLink>
            <ButtonLink href={content.menuAction.href} variant="secondary" className={styles.menuButton}>
              <Icon name={content.menuAction.icon} size="lg" />
              <span>{content.menuAction.label}</span>
            </ButtonLink>
            {!compact && (
              <Button variant="quiet" onClick={() => concierge?.open('ask')}>
                <Icon name={content.whatsappAction.icon} size="sm" tone="accent" />
                <span>{content.whatsappAction.label}</span>
              </Button>
            )}
          </div>

          <div className={styles.partners}>
            <span className={cx('type-label-sm', styles.partnersLabel)}>{partners.label}</span>
            <div className={styles.partnerList}>
              {partners.items.map((partner) => (
                <Chip key={partner.label} tone="highest" href={partner.href}>
                  {partner.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.showcase}>
          <figure className={styles.arch}>
            <CoverImage image={showcase.image} priority className={styles.archImage} />
            <div className={styles.archShade} aria-hidden="true" />
            <LanternGlints />
            <div className={styles.crest} aria-hidden="true">
              <span className={styles.crestBadge}>
                <Icon name={showcase.crestIcon} size="3xl" tone="accent" />
              </span>
            </div>
            <figcaption className={styles.status}>
              <span className={styles.statusMain}>
                <span
                  className={styles.liveDot}
                  aria-hidden="true"
                  data-closed={hours && !hours.open ? 'true' : undefined}
                />
                <span className={styles.statusText}>
                  <span className={cx('type-label-sm', styles.statusTitle)}>
                    {hours && !hours.open ? showcase.status.closedTitle : showcase.status.title}
                  </span>
                  <span className={cx('type-body-sm', styles.statusSubtitle)}>
                    {hours?.late ? showcase.status.lateSubtitle : showcase.status.subtitle}
                  </span>
                </span>
              </span>
              <span className={styles.statusTime}>
                <Icon name={showcase.status.icon} size="sm" />
                <span className={cx('type-label-sm', styles.statusTimeText)}>{hours?.timeLabel}</span>
              </span>
            </figcaption>
          </figure>

          {isShown(rating) && (
            <div className={styles.rating} {...claimMark(rating)}>
              <span className={styles.ratingIcon}>
                <Icon name={rating.icon} size="3xl" />
              </span>
              <span className={styles.ratingText}>
                <span className={styles.ratingValueRow}>
                  <span className={cx('type-headline-sm', styles.ratingValue)}>{rating.value}</span>
                  <Icon name={rating.valueIcon} size="sm" />
                </span>
                <span className={cx('type-label-sm', styles.ratingLabel)}>{rating.label}</span>
                {rating.source && <span className={cx('type-label-sm', styles.ratingLabel)}>{rating.source}</span>}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
