import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dish, MenuRegistryContent } from '../../../data/types'
import { useFlip } from '../../../hooks/useFlip'
import { useActiveSection } from '../../../hooks/useActiveSection'
import { cx } from '../../../utils/cx'
import { availability } from '../../../utils/menu'
import { changeoverLine, shortTime } from '../../../utils/moments'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import type { PageContext } from '../../../app/pages/types'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { DishRow } from '../../ui/DishRow/DishRow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './MenuRegistry.module.css'
import { ui } from '../../../data/ui'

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
  const [picked, setPicked] = useState('all')
  const concierge = useConcierge()
  const { picker } = content
  const option = picker.options.find((entry) => entry.id === picked)
  // The time the menu is shown for: undefined is the whole list, "Now" follows the clock.
  const at = picked === 'all' ? undefined : (option?.minute ?? minute)
  // Nothing is served behind a shut door, whatever a dish's own window says.
  const shut = picked === 'now' && !hours.open
  const change = changeoverLine({ minute, ...hours })
  const chapterId = (chapter: string) => `${id}-${chapter}`
  const chapterIds = useMemo(() => content.chapters.map((chapter) => `${id}-${chapter.id}`), [content.chapters, id])
  const active = useActiveSection(chapterIds, chapterIds[0], id)
  const chipBar = useRef<HTMLDivElement>(null)
  // Dishes slide to their new place when a picked time brings the served ones to the top.
  const flip = useFlip<HTMLDivElement>()

  // Keep the active chapter's chip in view inside the scrolling chip bar.
  useEffect(() => {
    const bar = chipBar.current
    const chip = bar?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!bar || !chip) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const barBox = bar.getBoundingClientRect()
    const chipBox = chip.getBoundingClientRect()
    bar.scrollBy({ left: chipBox.left + chipBox.width / 2 - (barBox.left + barBox.width / 2), behavior: reduce ? 'auto' : 'smooth' })
  }, [active])

  const isReady = (dish: Dish) => at === undefined || (!shut && (!dish.window || availability(dish.window, at).now))

  const timeText = (template: string, time: number) => template.replace('{time}', shortTime(time % 1440))

  const laterText = (dish: Dish): string | undefined => {
    if (at === undefined || isReady(dish) || !dish.window) return undefined
    const status = availability(dish.window, at)
    return timeText(picked === 'now' && status.tomorrow ? picker.tomorrow : picker.from, status.startsAt)
  }

  const untilText = (dish: Dish): string | undefined => {
    if (at === undefined || !isReady(dish) || !dish.window) return undefined
    return dish.window.to > 1440 ? picker.untilClose : timeText(picker.until, dish.window.to)
  }

  /** Served dishes first, and chapters that have any before those that have none; the rest keep their order. */
  const readyFirst = <T,>(list: T[], ready: (item: T) => boolean): T[] => [...list.filter(ready), ...list.filter((item) => !ready(item))]
  const chapters = readyFirst(content.chapters, (chapter) => content.dishes.some((dish) => dish.category === chapter.id && isReady(dish)))

  const index = (variant: 'bar' | 'side') => (
    <nav
      aria-label={content.indexLabel}
      className={variant === 'bar' ? styles.bar : styles.side}
      data-print="hide"
    >
      <div ref={variant === 'bar' ? chipBar : undefined} className={styles.chips}>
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
  )

  return (
    <Section id={id} tone="lowest" aria-label={content.title} className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.printHeader}>
          <p className="type-headline-md">{content.print.heading}</p>
          <p className="type-body-sm">{content.print.details}</p>
        </div>

        {index('bar')}

        <div className={styles.layout}>
          {index('side')}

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

            {chapters.map((chapter) => {
              const dishes = content.dishes.filter((dish) => dish.category === chapter.id)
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
                  {groups.map((group) => (
                    <div key={group.label} className={styles.group}>
                      {groups.length > 1 && <h3 className={cx('type-label-eyebrow', styles.groupTitle)}>{group.label}</h3>}
                      <ul className={styles.list}>
                        {readyFirst(group.dishes, isReady).map((dish) => (
                          <DishRow key={dish.id} dish={dish} later={laterText(dish)} until={untilText(dish)} nowMinute={at} askLabel={ui.askPrice} onAdd={onAddDish} />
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
