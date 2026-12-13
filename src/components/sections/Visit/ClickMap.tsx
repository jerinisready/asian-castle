import { useState } from 'react'
import type { VisitContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { Button } from '../../ui/Button/Button'
import { Icon } from '../../ui/Icon/Icon'
import styles from './Visit.module.css'

interface ClickMapProps {
  content: VisitContent['map']
  /** Shown on the card before the map loads. */
  addressLines: string[]
}

/** A map that loads nothing from Google until the visitor asks for it. */
export function ClickMap({ content, addressLines }: ClickMapProps) {
  const [loaded, setLoaded] = useState(false)
  const src = `https://www.google.com/maps?q=${encodeURIComponent(content.query)}&output=embed`
  return (
    <div className={styles.map}>
      {loaded ? (
        <>
          <iframe
            className={styles.frame}
            src={src}
            title={content.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            allowFullScreen
          />
          <Button variant="quiet" size="sm" className={styles.mapRemove} onClick={() => setLoaded(false)}>
            <span>{content.hideLabel}</span>
          </Button>
        </>
      ) : (
        <div className={styles.mapCard}>
          <Icon name="location_on" size="3xl" tone="gold" />
          <p className={cx('type-body-md', styles.mapAddress)}>
            {addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <Button variant="secondary" onClick={() => setLoaded(true)}>
            <Icon name="near_me" size="md" tone="accent" />
            <span>{content.loadLabel}</span>
          </Button>
          <p className={cx('type-label-sm', styles.mapNote)}>{content.privacyNote}</p>
        </div>
      )}
    </div>
  )
}
