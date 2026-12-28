import type { EventsContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Events.module.css'

interface EventsOverviewProps {
  content: EventsContent
  occasion: string
  onChoose: (kind: string) => void
}

/** The owner's proof line, the kinds of occasion, and how it works. Calm, one idea per block. */
export function EventsOverview({ content, occasion, onChoose }: EventsOverviewProps) {
  const { proof, kinds, steps } = content
  return (
    <Section tone="lowest" aria-label={kinds.title} data-print="hide">
      <Container className={styles.stack}>
        <p className={cx('type-headline-md', styles.proof)}>
          <Icon name={proof.icon} size="2xl" tone="gold" />
          <span>{proof.text}</span>
        </p>

        <div className={styles.block}>
          <div>
            <Eyebrow icon={kinds.eyebrow.icon} iconSize="md">
              {kinds.eyebrow.label}
            </Eyebrow>
            <h2 className={cx('type-headline-lg', styles.title)}>{kinds.title}</h2>
          </div>
          <ul className={styles.kinds}>
            {kinds.items.map((item, index) => (
              <li key={item}>
                <button type="button" className={styles.kind} aria-pressed={occasion === item} onClick={() => onChoose(item)}>
                  <span className={cx('type-label-eyebrow', styles.kindNumber)} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="type-headline-sm">{item}</span>
                  <Icon name="arrow_forward" size="md" tone="accent" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.block}>
          <div>
            <Eyebrow icon={steps.eyebrow.icon} iconSize="md">
              {steps.eyebrow.label}
            </Eyebrow>
            <h2 className={cx('type-headline-lg', styles.title)}>{steps.title}</h2>
          </div>
          <ol className={styles.steps}>
            {steps.items.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={cx('type-headline-md', styles.stepNumber)} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={styles.stepText}>
                  <span className={cx('type-headline-sm', styles.stepTitle)}>{step.title}</span>
                  <span className={cx('type-body-md', styles.muted)}>{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
