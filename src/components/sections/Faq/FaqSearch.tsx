import { useId } from 'react'
import type { FaqPageContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { Icon } from '../../ui/Icon/Icon'
import styles from './Faq.module.css'

interface FaqSearchProps {
  content: FaqPageContent
  query: string
  onQuery: (query: string) => void
}

/** The search box and the topics, at the top of the page. */
export function FaqSearch({ content, query, onQuery }: FaqSearchProps) {
  const id = useId()
  return (
    <div className={styles.finder}>
      <div className={styles.searchBox}>
        <Icon name="forum" size="lg" tone="accent" />
        <label htmlFor={id} className="sr-only">
          {content.searchLabel}
        </label>
        <input
          id={id}
          type="search"
          className={cx('type-body-lg', styles.search)}
          placeholder={content.searchPlaceholder}
          value={query}
          onChange={(event) => onQuery(event.target.value)}
        />
      </div>
      <nav className={styles.topics} aria-label="Topics">
        {content.groups.map((group) => (
          <a key={group.id} href={`#faq-${group.id}`} className={cx('type-label-md', styles.topic)} onClick={() => onQuery('')}>
            {group.title}
          </a>
        ))}
      </nav>
    </div>
  )
}
