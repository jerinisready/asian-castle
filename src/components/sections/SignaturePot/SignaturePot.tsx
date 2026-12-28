import { useId, useState } from 'react'
import { notServedNow } from '../../../utils/orderTimes'
import type { SignatureContent, TableItem } from '../../../data/types'
import { claimMark, shown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { DumSteam } from '../../effects/DumSteam/DumSteam'
import { Button } from '../../ui/Button/Button'
import { CoverImage } from '../../ui/CoverImage/CoverImage'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './SignaturePot.module.css'

interface SignaturePotProps {
  /** Anchor id for in-page navigation. */
  id?: string
  content: SignatureContent
  onAddItem: (item: TableItem) => void
}

/** The house biryani: steaming pot on one side, its story and specs on the other. */
export function SignaturePot({ id, content, onAddItem }: SignaturePotProps) {
  const { panel, title, specs, addAction, sidesAction } = content
  const [sidesOpen, setSidesOpen] = useState(false)
  const sidesId = useId()

  return (
    <Section id={id} tone="surface" spacing="xl" className={styles.section} aria-labelledby="signature-title">
      <Container className={styles.grid}>
        <div className={styles.mediaColumn}>
          <figure className={cx(styles.frame, 'slow-drift')}>
            <CoverImage image={content.image} className={styles.image} />
            <div className={styles.steamLayer}>
              <DumSteam />
            </div>
            <figcaption className={styles.panel}>
              <span className={styles.panelMain}>
                <Icon name={panel.icon} size="xl" tone="accent" />
                <span className={styles.panelText}>
                  <span className={cx('type-label-sm', styles.panelTitle)}>{panel.title}</span>
                  <span className={cx('type-body-sm', styles.panelSubtitle)}>{panel.subtitle}</span>
                </span>
              </span>
              <span className={cx('type-headline-sm', styles.price)}>{panel.price}</span>
            </figcaption>
          </figure>
        </div>

        <div className={styles.story}>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 id="signature-title" className={cx('type-headline-lg', styles.title)}>
            {title.lead}
            <br />
            <span className={styles.titleAccent}>{title.accent}</span>
          </h2>
          <p className={cx('type-label-md', styles.served)}>
            <Icon name="schedule" size="sm" tone="accent" />
            <span>{notServedNow(addAction.item.name) ?? content.served}</span>
          </p>

          <ul className={styles.specs}>
            {shown(specs).map((spec) => (
              <li key={spec.title} className={styles.spec} {...claimMark(spec)}>
                <Icon name={spec.icon} size="xl" tone="accent" className={styles.specIcon} />
                <span className={styles.specText}>
                  <span className={cx('type-label-md', styles.specTitle)}>{spec.title}</span>
                  <span className={cx('type-body-sm', styles.specDescription)}>{spec.description}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Button size="lg" onClick={() => onAddItem(addAction.item)}>
              <Icon name={addAction.icon} size="md" tone="accent" />
              <span>{addAction.label}</span>
            </Button>
            <Button
              variant="secondary"
              className={styles.sidesToggle}
              aria-expanded={sidesOpen}
              aria-controls={sidesId}
              onClick={() => setSidesOpen((open) => !open)}
            >
              <Icon name={sidesAction.icon} size="md" />
              <span>{sidesAction.label}</span>
            </Button>
          </div>

          <div id={sidesId} hidden={!sidesOpen} className={styles.sides}>
            <p className={cx('type-body-sm', styles.sidesIntro)}>{sidesAction.intro}</p>
            <ul className={cx('type-body-sm', styles.sidesList)}>
              {sidesAction.items.map((item) => (
                <li key={item} className={styles.sidesItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
