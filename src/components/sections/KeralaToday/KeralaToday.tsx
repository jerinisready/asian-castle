import type { CSSProperties } from 'react'
import { useRemoteWeather } from '../../../hooks/useRemoteWeather'
import type { KeralaTodayContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './KeralaToday.module.css'

const DROPS = 7

/**
 * A small, quiet card: the weather in central Kerala now. It appears only once a real reading exists and leaves no
 * gap when there is none (offline, or the request fails). While it rains there the card darkens and a few drops fall
 * (a still tint only, with reduced motion).
 */
export function KeralaToday({ id, content }: { id: string; content: KeralaTodayContent }) {
  const weather = useRemoteWeather(content.latitude, content.longitude, 'kerala', 'kerala')
  if (!weather) return null

  const raining = weather.rainMm > 0 || ['drizzle', 'rain', 'showers', 'storm'].includes(weather.condition)

  return (
    <Section id={id} tone="surface" spacing="xl" aria-labelledby={`${id}-title`}>
      <Container width="narrow">
        <div className={cx(styles.card, raining && styles.rain)} data-raining={raining || undefined}>
          {raining && (
            <span className={styles.drops} aria-hidden="true">
              {Array.from({ length: DROPS }, (_, i) => (
                <span key={i} className={styles.drop} style={{ '--i': i } as CSSProperties} />
              ))}
            </span>
          )}
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-md', styles.title)}>
            {content.title}
          </h2>
          <p className={cx('type-label-md', styles.place)}>{content.place}</p>
          <div className={styles.figures}>
            <p className={styles.temp}>
              <span className="sr-only">{content.tempLabel} </span>
              <span className={cx('type-headline-lg', 'type-numeric')}>{Math.round(weather.tempC)}°C</span>
            </p>
            <p className={cx('type-body-md', styles.sky)}>
              {content.sky[weather.condition]}
              <span className={styles.feels}>
                {' · '}
                {content.feelsLabel} {Math.round(weather.feelsC)}°C
              </span>
            </p>
          </div>
          {raining && <p className={cx('type-body-sm', styles.rainLine)}>{content.rainLine}</p>}
          {content.credit && (
            <a className={cx('type-label-sm', styles.credit)} href={content.credit.href} target="_blank" rel="noopener noreferrer">
              {content.credit.label}
            </a>
          )}
        </div>
      </Container>
    </Section>
  )
}
