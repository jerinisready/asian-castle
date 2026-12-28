import type { PrivacyContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { PhoneReveal } from '../../ui/PhoneReveal/PhoneReveal'
import { Button } from '../../ui/Button/Button'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Privacy.module.css'
import { ui } from '../../../data/ui'

interface PrivacyProps {
  id: string
  content: PrivacyContent
  onAsk: () => void
}

/** A short policy page (privacy, terms, food safety): an optional callout on top, then plain sections. */
export function Privacy({ id, content, onAsk }: PrivacyProps) {
  const { allergen, layout = 'clauses' } = content
  const anchor = (index: number) => `${id}-${index + 1}`
  return (
    <Section id={id} tone="surface" aria-label={ui.policySection}>
      <Container width="narrow" className={styles.page}>
        <nav className={styles.index} aria-label={ui.onThisPage}>
          <p className={cx('type-label-eyebrow', styles.indexTitle)}>{ui.onThisPage}</p>
          <ol className={styles.indexList}>
            {content.sections.map((section, index) => (
              <li key={section.title}>
                <a href={`#${anchor(index)}`} className={cx('type-label-md', styles.jump)}>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.stack}>
          {content.summary && (
            <div className={styles.summary}>
              <h2 className={cx('type-label-eyebrow', styles.indexTitle)}>{ui.inShort}</h2>
              <ul className={styles.summaryList}>
                {content.summary.map((line) => (
                  <li key={line} className={cx('type-headline-sm', styles.summaryLine)}>
                    <Icon name="check" size="md" tone="accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {allergen && (
            <section className={cx(styles.block, styles.allergen)} aria-labelledby={`${id}-allergen`}>
              <h2 id={`${id}-allergen`} className={cx('type-headline-md', styles.heading)}>
                <Icon name={allergen.icon} size="lg" tone="accent" />
                <span>{allergen.title}</span>
              </h2>
              <p className="type-body-lg">{allergen.text}</p>
              <div className={styles.actions}>
                <Button variant="whatsapp" onClick={onAsk}>
                  <Icon name="chat" size="md" />
                  <span>{allergen.ask}</span>
                </Button>
                <PhoneReveal label={allergen.call} variant="primary" />
              </div>
            </section>
          )}

          {content.sections.map((section, index) => (
            <section
              key={section.title}
              id={anchor(index)}
              className={cx(styles.block, styles.section, styles[layout])}
              aria-labelledby={`${anchor(index)}-title`}
            >
              <h2 id={`${anchor(index)}-title`} className={cx('type-headline-md', styles.heading)}>
                <span className={cx('type-headline-md', styles.mark)} aria-hidden="true">
                  {layout === 'clauses' ? String(index + 1).padStart(2, '0') : <Icon name={section.icon} size="lg" tone="accent" />}
                </span>
                <span>{section.title}</span>
              </h2>
              {section.intro && <p className={cx('type-body-md', styles.muted)}>{section.intro}</p>}
              <ul className={cx('type-body-md', styles.list)}>
                {section.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
              {section.outro && <p className={cx('type-body-md', styles.muted)}>{section.outro}</p>}
            </section>
          ))}
        </div>
      </Container>
    </Section>
  )
}
