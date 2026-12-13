import type { PrivacyContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { telLink } from '../../../utils/links'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Privacy.module.css'
import { ui } from '../../../data/ui'

interface PrivacyProps {
  id: string
  content: PrivacyContent
  phoneDial: string
  onAsk: () => void
}

/** One short page: the allergen note, what the site stores, and which outside services it may contact. */
export function Privacy({ id, content, phoneDial, onAsk }: PrivacyProps) {
  const { allergen } = content
  return (
    <Section id={id} tone="surface" aria-label={ui.privacySection}>
      <Container width="narrow" className={styles.stack}>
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
            <ButtonLink href={telLink(phoneDial)}>
              <Icon name="call" size="md" tone="accent" />
              <span>{allergen.call}</span>
            </ButtonLink>
          </div>
        </section>

        {content.sections.map((section, index) => (
          <section key={section.title} className={styles.block} aria-labelledby={`${id}-${index}`}>
            <h2 id={`${id}-${index}`} className={cx('type-headline-md', styles.heading)}>
              <Icon name={section.icon} size="lg" tone="accent" />
              <span>{section.title}</span>
            </h2>
            {section.intro && <p className={cx('type-body-md', styles.muted)}>{section.intro}</p>}
            <ul className={cx('type-body-md', styles.list)}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {section.outro && <p className={cx('type-body-md', styles.muted)}>{section.outro}</p>}
          </section>
        ))}
      </Container>
    </Section>
  )
}
