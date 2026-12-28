import { useEffect, useState } from 'react'
import { dish } from '../../../data/dishes'
import type { Dish, HeroContent, SeasonalMoment } from '../../../data/types'
import { claimMark, isShown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { availability, nowLabel, priceNumber } from '../../../utils/menu'
import { reducedMotion } from '../../../utils/motion'
import { DumSteam } from '../../effects/DumSteam/DumSteam'
import { LanternGlints } from '../../effects/LanternGlints/LanternGlints'
import { AddButton } from '../../ui/AddButton/AddButton'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { SeasonalMark } from '../../ui/SeasonalMark/SeasonalMark'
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
  moment?: HeroMoment
  /** Live open state in Sharjah time. */
  hours: { open: boolean; timeLabel: string }
  /** Minutes after midnight in Sharjah. */
  minute: number
  onAddDish: (dish: Dish) => void
}

/** How long each plate stays before the next one. */
const PLATE_MS = 6000

/** The arrival choreography plays on the first visit to the page only, not when coming back to it. */
let introPlayed = false

/** The plates for this time of day; while closed, the first ones out in the morning. */
function platesFor(content: HeroContent, minute: number, open: boolean) {
  const { groups } = content.plates
  const group = open ? ([...groups].reverse().find((entry) => minute >= entry.from) ?? groups[groups.length - 1]) : groups[0]
  return group.ids.map(dish)
}

/** Chapter 1 — Arrival. The name, what is cooking right now, and two ways on. The food is on the first screen. */
export function Hero({ id, content, hours, minute, moment, onAddDish }: HeroProps) {
  const [intro] = useState(() => {
    const first = !introPlayed
    introPlayed = true
    return first
  })
  const [step, setStep] = useState(0)
  const [held, setHeld] = useState(false)
  // Once the guest picks a plate it stays.
  const [chosen, setChosen] = useState(false)
  const { pill, headline, plates, status, rating } = content
  const dishes = platesFor(content, minute, hours.open)
  const current = dishes[step % dishes.length]
  const served = hours.open && (!current.window || availability(current.window, minute).now)

  // The plates turn over by themselves, unless the guest is on them or has asked for stillness.
  useEffect(() => {
    if (held || chosen || reducedMotion()) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setStep((n) => n + 1)
    }, PLATE_MS)
    return () => window.clearInterval(timer)
  }, [held, chosen])

  return (
    <section id={id} className={cx(styles.hero, intro && styles.intro)} aria-labelledby={`${id}-title`}>
      <div className={styles.fade} aria-hidden="true" />
      <div className={styles.glowBurgundy} aria-hidden="true" />
      <div className={styles.glowBrass} aria-hidden="true" />

      <div className={styles.grid}>
        <div className={styles.lead}>
          <p className={styles.pill}>
            <Icon name={pill.icon} size="md" tone="accent" />
            <span className={cx('type-label-eyebrow', styles.pillText, styles.pillLong)}>{pill.label}</span>
            <span className={cx('type-label-eyebrow', styles.pillText, styles.pillShort)}>{content.pillShort}</span>
          </p>

          <div>
            <h1 id={`${id}-title`} className={cx('type-display-hero', styles.title)}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{headline.lead}</span>
              </span>
              <span className={cx(styles.line, styles.titleAccent)}>
                <span className={styles.lineInner}>{headline.accent}</span>
              </span>
            </h1>
            <div className={cx('gold-rule', styles.rule)} aria-hidden="true" />
          </div>

          <p className={cx('type-label-md', styles.cuisines)}>{content.cuisineLine}</p>

          <p className={cx('type-body-lg', styles.description)}>{content.description}</p>

          <div className={styles.moment}>
            <p className={cx('type-label-md', styles.status)} data-closed={hours.open ? undefined : 'true'}>
              {hours.open && <span className="live-pulse" aria-hidden="true" />}
              <strong>{hours.open ? status.open : status.closed}</strong>
              <span>· {hours.timeLabel}</span>
            </p>
            {moment?.line && (
              <p className={cx('type-label-md', styles.momentLine)}>
                <Icon name="schedule" size="sm" tone="accent" />
                <span>
                  {moment.line}
                  {moment.here && <span className={styles.here}> · {moment.here}</span>}
                </span>
              </p>
            )}
            {moment?.season && (
              <p className={cx('type-label-md', styles.season)}>
                <SeasonalMark mark={moment.season.moment.mark} />
                <span>
                  {moment.season.moment.greeting}
                  {moment.season.iftar && <span className={styles.here}> {moment.season.iftar}.</span>}
                  {moment.season.moment.hours && <span className={styles.here}> {moment.season.moment.hours}</span>}
                </span>
              </p>
            )}
          </div>
        </div>

        <div
          className={styles.showcase}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <figure className={cx(styles.arch, 'slow-drift')}>
            {dishes.map((plate) => (
              <img
                key={plate.id}
                src={plate.image?.src}
                alt={plate.id === current.id ? plate.name : ''}
                aria-hidden={plate.id === current.id ? undefined : true}
                className={cx(styles.plate, plate.id === current.id && styles.plateOn)}
                fetchPriority={plate.id === dishes[0].id ? 'high' : 'low'}
                decoding="async"
              />
            ))}
            <div className={styles.archShade} aria-hidden="true" />
            <div className={styles.steam} aria-hidden="true">
              <DumSteam />
            </div>
            <LanternGlints />
            <figcaption className={styles.card}>
              <span className={styles.cardText}>
                <span className={cx('type-label-eyebrow', styles.cardLabel)}>{!hours.open ? plates.closedLabel : served ? plates.label : plates.soonLabel}</span>
                <span className={cx('type-headline-sm', styles.cardName)}>{current.name}</span>
                <span className={cx('type-label-sm', styles.cardWhen)}>
                  {current.price !== 'ask' && <strong className={styles.cardPrice}>{priceNumber(current.price)} AED</strong>}
                  {current.window && ` · ${nowLabel(current.window, minute, hours.open, plates)}`}
                </span>
              </span>
              {served && current.price !== 'ask' && (
                <AddButton className={styles.add} itemKey={current.id} label={`Add ${current.name} to your table order`} onAdd={() => onAddDish(current)} />
              )}
            </figcaption>
          </figure>

          <div className={styles.picks} role="group" aria-label={plates.pickLabel}>
            {dishes.map((plate, index) => (
              <button
                key={plate.id}
                type="button"
                className={cx(styles.pick, plate.id === current.id && styles.pickOn)}
                aria-pressed={plate.id === current.id}
                aria-label={plate.name}
                onClick={() => {
                  setStep(index)
                  setChosen(true)
                }}
              >
                <img src={plate.image?.src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <div className={styles.actions}>
            <ButtonLink href={content.menuAction.href} size="lg">
              <Icon name={content.menuAction.icon} size="lg" tone="accent" />
              <span>{content.menuAction.label}</span>
              <Icon name="arrow_forward" size="md" />
            </ButtonLink>
            <ButtonLink href={content.reserveAction.href} variant="secondary" size="lg">
              <Icon name={content.reserveAction.icon} size="lg" />
              <span>{content.reserveAction.label}</span>
            </ButtonLink>
          </div>
          {isShown(rating) && (
            <p className={cx('type-body-sm', styles.rating)} {...claimMark(rating)}>
              <Icon name={rating.icon} size="sm" tone="accent" />
              <span>
                <strong>{rating.value}</strong> {rating.label} · {rating.guests}
              </span>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
