import { useState } from 'react'
import { dish } from '../../../data/dishes'
import { day } from '../../../data/story'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './DayTimeline.module.css'

/** The kitchen's day as a rail to tap through. It opens on the hour it is now in Sharjah. */
export function DayTimeline({ minute }: { minute: number }) {
  // After midnight and before opening it is still late night.
  const now = minute < day.stops[0].at ? day.stops.length - 1 : day.stops.findLastIndex((stop) => minute >= stop.at)
  const [at, setAt] = useState(now)
  const stop = day.stops[at]

  return (
    <Section id="story-day" tone="low" spacing="xl" aria-labelledby="story-day-title">
      <Container width="narrow" className={styles.stack}>
        <div>
          <Eyebrow icon={day.eyebrow.icon} iconSize="md">
            {day.eyebrow.label}
          </Eyebrow>
          <h2 id="story-day-title" className={cx('type-headline-lg', styles.title)}>
            {day.title}
          </h2>
        </div>

        <ol className={styles.rail}>
          {day.stops.map((item, index) => (
            <li key={item.time}>
              <button
                type="button"
                className={cx('type-label-md', styles.stop, index < at && styles.past)}
                aria-pressed={index === at}
                onClick={() => setAt(index)}
              >
                <span className={styles.dot} aria-hidden="true" data-now={index === now || undefined} />
                <span>{item.time}</span>
              </button>
            </li>
          ))}
        </ol>

        <div key={stop.time} className={styles.panel} aria-live="polite">
          <h3 className={cx('type-headline-md', styles.heading)}>{stop.title}</h3>
          <p className={cx('type-body-lg', styles.text)}>{stop.text}</p>
          <ul className={styles.dishes}>
            {stop.dishIds.map((id) => {
              const item = dish(id)
              return (
                <li key={id} className={styles.dish}>
                  <span className={styles.plate}>{item.image && <img src={item.image.src} alt="" loading="lazy" />}</span>
                  <span className={cx('type-label-md', styles.name)}>{item.name}</span>
                </li>
              )
            })}
          </ul>
          <ButtonLink href={day.menuLink.href} variant="secondary">
            <Icon name={day.menuLink.icon} size="md" tone="accent" />
            <span>{day.menuLink.label}</span>
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}
