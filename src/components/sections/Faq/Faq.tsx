import { useId, useState } from 'react'
import type { FaqPageContent } from '../../../data/types'
import { claimMark, shown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { Button } from '../../ui/Button/Button'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import events from '../Events/Events.module.css'
import styles from './Faq.module.css'

interface FaqProps {
  id: string
  content: FaqPageContent
  onAsk: () => void
}

/** Grouped questions with a search box. Matching answers open by themselves while searching. */
export function Faq({ id, content, onAsk }: FaqProps) {
  const [query, setQuery] = useState('')
  const searchId = useId()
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

  return (
    <Section id={id} tone="surface" aria-label={content.searchLabel}>
      <Container width="narrow" className={events.stack}>
        <div className={events.field}>
          <label htmlFor={searchId} className={cx('type-label-md', events.label)}>
            {content.searchLabel}
          </label>
          <input
            id={searchId}
            type="search"
            className={cx('type-body-lg', events.control, styles.search)}
            placeholder={content.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <p className="sr-only" role="status">
          {words.length > 0 ? `${groups.reduce((n, group) => n + group.items.length, 0)} answers` : ''}
        </p>

        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`${id}-${group.id}`}>
            <h2 id={`${id}-${group.id}`} className={cx('type-headline-md', events.title)}>
              {group.title}
            </h2>
            {/* Keyed by the search, so answers open while searching and close again when it is cleared. */}
            <div className={events.faq} key={words.length > 0 ? 'search' : 'browse'}>
              {group.items.map((item) => (
                <details key={item.question} className={events.question} open={words.length > 0 || undefined} {...claimMark(item)}>
                  <summary className={cx('type-headline-sm', events.summary)}>{item.question}</summary>
                  <p className={cx('type-body-lg', events.muted, events.answer)}>{item.answer}</p>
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
