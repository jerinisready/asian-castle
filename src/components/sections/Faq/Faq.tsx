import { faqActions } from '../../../data/pageContent'
import type { FaqAction, FaqPageContent } from '../../../data/types'
import { claimMark, shown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import events from '../Events/Events.module.css'
import styles from './Faq.module.css'

interface FaqProps {
  id: string
  content: FaqPageContent
  query: string
  onAsk: () => void
}

/** Grouped questions. Matching answers open by themselves while searching, and each ends in the next action. */
export function Faq({ id, content, query, onAsk }: FaqProps) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const groups = content.groups
    .map((group) => ({
      ...group,
      items: shown(group.items).filter((item) => {
        const text = `${group.title} ${item.question} ${item.answer}`.toLowerCase()
        return words.every((word) => text.includes(word))
      }),
    }))
    .filter((group) => group.items.length > 0)

  const answerAction = (action: FaqAction) => {
    if (action === 'ask')
      return (
        <Button variant="secondary" size="sm" onClick={onAsk}>
          <Icon name="chat" size="md" tone="accent" />
          <span>{content.ask}</span>
        </Button>
      )
    const { icon, label, href, external } = faqActions[action]
    return (
      <ButtonLink href={href} variant="secondary" size="sm" external={external}>
        <Icon name={icon} size="md" tone="accent" />
        <span>{label}</span>
      </ButtonLink>
    )
  }

  return (
    <Section id={id} tone="surface" aria-label={content.searchLabel}>
      <Container width="narrow" className={events.stack}>
        <p className="sr-only" role="status">
          {words.length > 0 ? `${groups.reduce((n, group) => n + group.items.length, 0)} answers` : ''}
        </p>

        {groups.map((group) => (
          <section key={group.id} id={`${id}-${group.id}`} className={styles.group} aria-labelledby={`${id}-${group.id}-title`}>
            <h2 id={`${id}-${group.id}-title`} className={cx('type-headline-md', events.title, styles.groupTitle)}>
              {group.title}
            </h2>
            {/* Keyed by the search, so answers open while searching and close again when it is cleared. */}
            <div className={events.faq} key={words.length > 0 ? 'search' : 'browse'}>
              {group.items.map((item) => (
                <details key={item.question} className={events.question} open={words.length > 0 || undefined} {...claimMark(item)}>
                  <summary className={cx('type-headline-sm', events.summary)}>{item.question}</summary>
                  <div className={styles.answer}>
                    <p className={cx('type-body-lg', events.muted)}>{item.answer}</p>
                    {answerAction(item.action ?? group.action)}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}

        {groups.length === 0 && <p className="type-body-lg">{content.noMatch}</p>}

        <Button variant="whatsapp" className={styles.ask} onClick={onAsk}>
          <Icon name="chat" size="md" />
          <span>{content.ask}</span>
        </Button>
      </Container>
    </Section>
  )
}
