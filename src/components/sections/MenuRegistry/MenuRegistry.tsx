import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dish, MenuCategoryId, MenuRegistryContent } from '../../../data/types'
import { useFlip } from '../../../hooks/useFlip'
import { useActiveSection } from '../../../hooks/useActiveSection'
import { cx } from '../../../utils/cx'
import { availability } from '../../../utils/menu'
import { matchesDish, searchTerms } from '../../../utils/menuSearch'
import { changeoverLine, shortTime } from '../../../utils/moments'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import type { PageContext } from '../../../app/pages/types'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { DishRow } from '../../ui/DishRow/DishRow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { LeadDishes } from './LeadDishes'
import styles from './MenuRegistry.module.css'

interface MenuRegistryProps {
  id: string
  content: MenuRegistryContent
  onAddDish: (dish: Dish) => void
  /** Minutes after midnight in Dubai now. */
  minute: number
  /** Whether the door is open now, and when that changes. */
  hours: NonNullable<PageContext['hours']>
}

/** Dishes in the order of the price list: by chapter, then by the list's own category, one row each. */
export function MenuRegistry({ id, content, onAddDish, minute, hours }: MenuRegistryProps) {
  // Opens on what is being served now; the whole day is one tap away.
  const [picked, setPicked] = useState('now')
  const [query, setQuery] = useState('')
  const [filterId, setFilterId] = useState('')
  const concierge = useConcierge()
  const { picker, finder } = content
  const option = picker.options.find((entry) => entry.id === picked)
  // Nothing is served behind a shut door: before opening, "Now" leads with what comes out first in the morning.
  const shut = picked === 'now' && !hours.open
  // The time the menu is shown for: undefined is the whole list, "Now" follows the clock.
  const at = picked === 'all' ? undefined : shut ? picker.openingMinute : (option?.minute ?? minute)
  const change = changeoverLine({ minute, ...hours })
  const chapterId = (chapter: string) => `${id}-${chapter}`
  const chapterIds = useMemo(() => content.chapters.map((chapter) => `${id}-${chapter.id}`), [content.chapters, id])
  // Dishes slide to their new place when a picked time brings the served ones to the top.
  const flip = useFlip<HTMLDivElement>()
  const results = useRef<HTMLDivElement>(null)

  const filter = finder.filters.find((entry) => entry.id === filterId)
  const terms = searchTerms(query, finder.spellings)
  const searching = terms.length > 0 || Boolean(filter)
  const found = searching ? content.dishes.filter((dish) => matchesDish(dish, terms, filter)) : content.dishes

  // A new search starts at its first result, not wherever the longer list had been scrolled to.
  useEffect(() => {
    const top = results.current
    if (searching && top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: 'instant' })
  }, [query, filterId, searching])

  const isReady = (dish: Dish) => at === undefined || !dish.window || availability(dish.window, at).now

  const timeText = (template: string, time: number) => template.replace('{time}', shortTime(time % 1440))

  const laterText = (dish: Dish): string | undefined => {
    if (at === undefined || isReady(dish) || !dish.window) return undefined
    const status = availability(dish.window, at)
    return timeText(picked === 'now' && !shut && status.tomorrow ? picker.tomorrow : picker.from, status.startsAt)
  }

  const untilText = (dish: Dish): string | undefined => {
    if (at === undefined || !isReady(dish) || !dish.window) return undefined
    if (shut) return timeText(picker.from, dish.window.from)
    return dish.window.to > 1440 ? picker.untilClose : timeText(picker.until, dish.window.to)
  }

  /** Served dishes first, and chapters that have any before those that have none; the rest keep their order. */
  const readyFirst = <T,>(list: T[], ready: (item: T) => boolean): T[] => [...list.filter(ready), ...list.filter((item) => !ready(item))]
  // The chapters that suit the hour come to the top: breakfast in the morning, the grill in the evening.
  const lead = at === undefined ? [] : ([...picker.leading].reverse().find((entry) => at >= entry.from) ?? picker.leading[picker.leading.length - 1]).chapters
  const rank = (chapter: MenuCategoryId) => (lead.includes(chapter) ? lead.indexOf(chapter) : lead.length)
  const chapters = readyFirst(
    content.chapters
      .filter((chapter) => found.some((dish) => dish.category === chapter.id))
      .sort((a, b) => rank(a.id) - rank(b.id)),
    (chapter) => content.dishes.some((dish) => dish.category === chapter.id && isReady(dish)),
  )
  const canAdd = (dish: Dish) => !shut && isReady(dish)
  // A search removes chapters and brings them back as new elements, so they are watched afresh when the set changes.
  const seen = useActiveSection(chapterIds, '', `${id} ${chapters.map((chapter) => chapter.id).join(' ')}`)
  const active = chapters.some((chapter) => chapterId(chapter.id) === seen) ? seen : chapters[0] && chapterId(chapters[0].id)

  const jump = (target: string) => document.getElementById(target)?.scrollIntoView()

  return (
    <Section id={id} tone="lowest" aria-label={content.title} className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.printHeader}>
          <p className="type-headline-md">{content.print.heading}</p>
          <p className="type-body-sm">{content.print.details}</p>
        </div>

        <div className={styles.layout}>
          <nav aria-label={content.indexLabel} className={styles.side} data-print="hide">
            <div className={styles.chips}>
              {chapters.map((chapter) => {
                const current = chapterId(chapter.id) === active
                return (
                  <a
                    key={chapter.id}
                    href={`#${chapterId(chapter.id)}`}
                    aria-current={current ? 'true' : undefined}
                    className={cx('type-label-md', styles.chip, current && styles.chipActive)}
                  >
                    {chapter.label}
                  </a>
                )
              })}
            </div>
          </nav>

          <div ref={flip} className={styles.content}>
            <div className={styles.tools} data-print="hide">
              <p className={cx('type-body-sm', styles.note)}>{content.priceNote}</p>
              <div role="group" aria-label={picker.label} className={styles.picker}>
                {picker.options.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={picked === entry.id}
                    className={cx('type-label-md', styles.pick, picked === entry.id && styles.pickOn)}
                    onClick={() => setPicked(entry.id)}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
              {change && <p className={cx('type-label-md', styles.change)}>{change}</p>}
              {shut && (
                <p className={cx('type-body-md', styles.shut)}>
                  <span>{picker.closed.replace('{opens}', shortTime(hours.changeAt))}</span>
                  <Button variant="whatsapp" size="sm" onClick={() => concierge?.open('order')}>
                    <Icon name={picker.preorder.icon} size="sm" />
                    <span>{picker.preorder.label}</span>
                  </Button>
                </p>
              )}
              {at !== undefined && !shut && <p className={cx('type-label-sm', styles.hint)}>{picker.hint}</p>}
            </div>

            {/* Where a search scrolls back to. */}
            <div ref={results} className={styles.anchor} />

            <div className={styles.finder} data-print="hide">
              <div className={styles.searchRow}>
                <input
                  type="search"
                  value={query}
                  aria-label={finder.searchLabel}
                  placeholder={finder.placeholder}
                  autoComplete="off"
                  enterKeyHint="search"
                  className={cx('type-body-md', styles.search)}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <select
                  aria-label={finder.chapterLabel}
                  className={cx('type-label-md', styles.jump)}
                  value={chapters.find((chapter) => chapterId(chapter.id) === active)?.id ?? ''}
                  onChange={(event) => jump(chapterId(event.target.value))}
                >
                  {chapters.map((chapter) => (
                    <option key={chapter.id} value={chapter.id}>
                      {chapter.label}
                    </option>
                  ))}
                </select>
              </div>
              <div role="group" aria-label={finder.filterLabel} className={styles.chips}>
                {finder.filters.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={filterId === entry.id}
                    className={cx('type-label-md', styles.chip, styles.filter, filterId === entry.id && styles.chipActive)}
                    onClick={() => setFilterId(filterId === entry.id ? '' : entry.id)}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
            </div>

            <p className={cx('type-label-md', styles.count)} role="status">
              {searching && (found.length === 0 ? finder.none : found.length === 1 ? finder.countOne : finder.count.replace('{count}', String(found.length)))}
            </p>
            {searching && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className={styles.clear}
                onClick={() => {
                  setQuery('')
                  setFilterId('')
                }}
              >
                <span>{finder.clear}</span>
              </Button>
            )}

            {chapters.map((chapter) => {
              const dishes = found.filter((dish) => dish.category === chapter.id)
              const leads = searching ? [] : (content.leads[chapter.id] ?? []).flatMap((leadId) => dishes.filter((dish) => dish.id === leadId))
              // The price list's own categories, kept in order, as small headings inside the chapter.
              const groups = dishes.reduce<Array<{ label: string; dishes: Dish[] }>>((all, dish) => {
                const label = dish.tag?.label ?? ''
                const group = all.find((entry) => entry.label === label)
                if (group) group.dishes.push(dish)
                else all.push({ label, dishes: [dish] })
                return all
              }, [])
              return (
                <section key={chapter.id} id={chapterId(chapter.id)} className={styles.chapter} aria-labelledby={`${chapterId(chapter.id)}-title`}>
                  <h2 id={`${chapterId(chapter.id)}-title`} className={cx('type-headline-lg', styles.chapterTitle)}>
                    {chapter.label}
                  </h2>
                  <LeadDishes dishes={leads} canAdd={canAdd} onAdd={onAddDish} />
                  {groups.map((group) => (
                    <div key={group.label} className={styles.group}>
                      {groups.length > 1 && <h3 className={cx('type-label-eyebrow', styles.groupTitle)}>{group.label}</h3>}
                      <ul className={styles.list}>
                        {readyFirst(group.dishes, isReady).map((dish) => (
                          <DishRow key={dish.id} dish={dish} later={laterText(dish)} until={untilText(dish)} nowMinute={at} closed={shut} onAdd={onAddDish} />
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              )
            })}

            <p className={cx('type-body-lg', styles.closing)} data-print="hide">
              <span>{content.closing.text}</span>
              <ButtonLink href={content.closing.bulk.href} size="md" variant="secondary">
                <Icon name={content.closing.bulk.icon} size="md" />
                <span>{content.closing.bulk.label}</span>
              </ButtonLink>
              <ButtonLink href={content.closing.order.href} size="md">
                <Icon name={content.closing.order.icon} size="md" />
                <span>{content.closing.order.label}</span>
              </ButtonLink>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
