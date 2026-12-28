import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dish, MenuRegistryContent } from '../../../data/types'
import { useFlip } from '../../../hooks/useFlip'
import { useActiveSection } from '../../../hooks/useActiveSection'
import { cx } from '../../../utils/cx'
import { availability, servedLabel, SIZE } from '../../../utils/menu'
import { matchesDish, searchTerms } from '../../../utils/menuSearch'
import { reducedMotion } from '../../../utils/motion'
import { changeoverLine, shortTime } from '../../../utils/moments'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import type { PageContext } from '../../../app/pages/types'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { DishRow } from '../../ui/DishRow/DishRow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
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
  // The time picker and quick filters stay behind one button, so dishes are on the first screen.
  const [filtering, setFiltering] = useState(false)
  const concierge = useConcierge()
  const whatsapp = useWhatsApp()
  const tabs = useRef<HTMLElement>(null)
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
  // Diet and allergen words are answered by a person; any dish with the word in its name still shows below.
  const diet = terms.some((term) => finder.ask.words.includes(term))
  const chosen = [picked !== 'now' && option?.label, filter?.label].filter(Boolean).join(' · ')

  // A new search starts at its first result, not wherever the longer list had been scrolled to.
  useEffect(() => {
    const top = results.current
    if (searching && top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: 'instant' })
  }, [query, filterId, searching])

  const isReady = (dish: Dish) => at === undefined || !dish.window || availability(dish.window, at).now

  const timeText = (template: string, time: number) => template.replace('{time}', shortTime(time % 1440))

  const untilText = (dish: Dish): string | undefined => {
    if (at === undefined || !isReady(dish) || !dish.window) return undefined
    if (shut) return timeText(picker.from, dish.window.from)
    return dish.window.to > 1440 ? undefined : timeText(picker.until, dish.window.to)
  }

  // Always in the menu's own order, morning first: the hour changes what each row says, never where it sits.
  const chapters = content.chapters.filter((chapter) => found.some((dish) => dish.course === chapter.id))
  /** "Served …" when every one of these dishes keeps the same hours; nothing where they differ. */
  const servedHours = (dishes: Dish[]) => {
    const [first] = dishes
    const window = first?.window
    const same = window && dishes.every((dish) => dish.window?.from === window.from && dish.window.to === window.to)
    return same ? servedLabel(window) : null
  }
  const groupHours = (chapter: string, label: string) =>
    servedHours(content.dishes.filter((dish) => dish.course === chapter && (dish.tag?.label ?? '') === label))
  /** Half and Full of one dish share a row; the price list keeps them as two, so an order still names the size. */
  const rows = (dishes: Dish[]) => {
    const bySize = new Map<string, Dish[]>()
    for (const dish of dishes) {
      const key = dish.name.replace(SIZE, '')
      bySize.set(key, [...(bySize.get(key) ?? []), dish])
    }
    return [...bySize.values()].map((sizes) => [...sizes].sort((a, b) => Number(a.price) - Number(b.price)))
  }
  // A search removes chapters and brings them back as new elements, so they are watched afresh when the set changes.
  const seen = useActiveSection(chapterIds, '', `${id} ${chapters.map((chapter) => chapter.id).join(' ')}`)
  const active = chapters.some((chapter) => chapterId(chapter.id) === seen) ? seen : chapters[0] && chapterId(chapters[0].id)

  // The current chapter's tab stays in view as the list is read.
  useEffect(() => {
    const strip = tabs.current
    const tab = strip?.querySelector<HTMLElement>('[aria-current]')
    if (!strip || !tab) return
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: reducedMotion() ? 'instant' : 'smooth' })
  }, [active])

  const chapterLinks = (className: string, activeClass: string) =>
    chapters.map((chapter) => {
      const current = chapterId(chapter.id) === active
      return (
        <a
          key={chapter.id}
          href={`#${chapterId(chapter.id)}`}
          aria-current={current ? 'true' : undefined}
          className={cx('type-label-md', className, current && activeClass)}
          onClick={() => setFiltering(false)}
        >
          {chapter.label}
        </a>
      )
    })

  return (
    <Section id={id} tone="lowest" aria-label={content.title} className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.printHeader}>
          <p className="type-headline-md">{content.print.heading}</p>
          <p className="type-body-sm">{content.print.details}</p>
        </div>

        <div className={styles.layout}>
          <nav aria-label={content.indexLabel} className={styles.side} data-print="hide">
            <div className={styles.chips}>{chapterLinks(styles.chip, styles.chipActive)}</div>
          </nav>

          <div ref={flip} className={styles.content}>
            <div className={styles.tools} data-print="hide">
              <p className={cx('type-body-sm', styles.note)}>{content.priceNote}</p>
              {at !== undefined && <p className={cx('type-body-sm', styles.note)}>{content.barKey}</p>}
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
            </div>

            {/* Where a search scrolls back to. */}
            <div ref={results} className={styles.anchor} />

            <div
              className={styles.finder}
              data-print="hide"
              onKeyDown={(event) => {
                if (event.key === 'Escape') setFiltering(false)
              }}
            >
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
                <button
                  type="button"
                  aria-expanded={filtering}
                  aria-controls={`${id}-filters`}
                  className={cx('type-label-md', styles.toggle, (filtering || chosen) && styles.chipActive)}
                  onClick={() => setFiltering(!filtering)}
                >
                  {finder.toggleLabel}
                  {chosen && <span>: {chosen}</span>}
                </button>
              </div>

              <div id={`${id}-filters`} className={styles.panel} hidden={!filtering}>
                <div role="group" aria-label={picker.label} className={styles.picker}>
                  {picker.options.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={picked === entry.id}
                      className={cx('type-label-md', styles.chip, styles.filter, picked === entry.id && styles.chipActive)}
                      onClick={() => {
                        setPicked(entry.id)
                        setFiltering(false)
                      }}
                    >
                      {entry.label}
                    </button>
                  ))}
                </div>
                <div role="group" aria-label={finder.filterLabel} className={styles.picker}>
                  {finder.filters.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={filterId === entry.id}
                      className={cx('type-label-md', styles.chip, styles.filter, filterId === entry.id && styles.chipActive)}
                      onClick={() => {
                        setFilterId(filterId === entry.id ? '' : entry.id)
                        setFiltering(false)
                      }}
                    >
                      {entry.label}
                    </button>
                  ))}
                </div>
                {at !== undefined && !shut && <p className={cx('type-label-sm', styles.hint)}>{picker.hint}</p>}
              </div>

              <nav ref={tabs} aria-label={content.indexLabel} className={cx(styles.chips, styles.tabs)}>
                {chapterLinks(styles.tab, styles.tabActive)}
              </nav>
            </div>

            {diet && (
              <div className={styles.ask}>
                <p className="type-headline-sm">{finder.ask.title}</p>
                <p className={cx('type-body-md', styles.note)}>{finder.ask.text}</p>
                <Button variant="whatsapp" size="sm" onClick={() => whatsapp.send(finder.ask.message.replace('{query}', query.trim()))}>
                  <Icon name={finder.ask.action.icon} size="sm" />
                  <span>{finder.ask.action.label}</span>
                </Button>
              </div>
            )}

            <p className={cx('type-label-md', styles.count)} role="status">
              {searching && !(diet && found.length === 0) && (found.length === 0 ? finder.none : found.length === 1 ? finder.countOne : finder.count.replace('{count}', String(found.length)))}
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
              const dishes = found.filter((dish) => dish.course === chapter.id)
              // The price list's own categories, kept in order, as small headings inside the chapter.
              const groups = dishes.reduce<Array<{ label: string; dishes: Dish[] }>>((all, dish) => {
                const label = dish.tag?.label ?? ''
                const group = all.find((entry) => entry.label === label)
                if (group) group.dishes.push(dish)
                else all.push({ label, dishes: [dish] })
                return all
              }, [])
              // From the chapter's whole list, so a search never changes what a heading says.
              const hoursLine = servedHours(content.dishes.filter((dish) => dish.course === chapter.id))
              return (
                <section key={chapter.id} id={chapterId(chapter.id)} className={styles.chapter} aria-labelledby={`${chapterId(chapter.id)}-title`}>
                  {/* Links from other pages name a section; they land on its first chapter. */}
                  {chapter.id !== chapter.section && chapters.find((other) => other.section === chapter.section) === chapter && (
                    <span id={chapterId(chapter.section)} className={styles.sectionAnchor} />
                  )}
                  <h2 id={`${chapterId(chapter.id)}-title`} className={cx('type-headline-lg', styles.chapterTitle)}>
                    {chapter.label}
                  </h2>
                  {hoursLine && <p className={cx('type-label-md', styles.hours)}>{hoursLine}</p>}
                  {groups.map((group) => (
                    <div key={group.label} className={styles.group}>
                      {groups.length > 1 && <h3 className={cx('type-label-eyebrow', styles.groupTitle)}>{group.label}</h3>}
                      {!hoursLine && groupHours(chapter.id, group.label) && <p className={cx('type-label-md', styles.hours)}>{groupHours(chapter.id, group.label)}</p>}
                      <ul className={styles.list}>
                        {rows(group.dishes).map((sizes) => {
                          const dish = sizes[sizes.length - 1]
                          return (
                            <DishRow
                              key={dish.id}
                              dish={dish}
                              sizes={sizes.length > 1 ? sizes : undefined}
                              later={!isReady(dish)}
                              until={untilText(dish)}
                              nowMinute={at}
                              onAdd={onAddDish}
                            />
                          )
                        })}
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
