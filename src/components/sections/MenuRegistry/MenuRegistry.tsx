import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dish, MenuRegistryContent } from '../../../data/types'
import { useFlip } from '../../../hooks/useFlip'
import { useActiveSection } from '../../../hooks/useActiveSection'
import { cx } from '../../../utils/cx'
import { availability, clockLabel } from '../../../utils/menu'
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
  /** Minutes after midnight in Dubai now. Needed for "Serving now"; without it the toggle is not shown. */
  minute?: number
}

/** Dishes in the order of the price list: by chapter, then by the list's own category, one row each. */
export function MenuRegistry({ id, content, onAddDish, minute }: MenuRegistryProps) {
  const [servingNow, setServingNow] = useState(false)
  const chapterId = (chapter: string) => `${id}-${chapter}`
  const chapterIds = useMemo(() => content.chapters.map((chapter) => `${id}-${chapter.id}`), [content.chapters, id])
  const active = useActiveSection(chapterIds, chapterIds[0], id)
  const chipBar = useRef<HTMLDivElement>(null)
  // Dishes slide to their new place when "Serving now" brings the ready ones to the top of each group.
  const flip = useFlip<HTMLDivElement>()

  // Keep the active chapter's chip in view inside the scrolling chip bar.
  useEffect(() => {
    const bar = chipBar.current
    const chip = bar?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!bar || !chip) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Measured on screen, so it works the same left to right and right to left.
    const barBox = bar.getBoundingClientRect()
    const chipBox = chip.getBoundingClientRect()
    bar.scrollBy({ left: chipBox.left + chipBox.width / 2 - (barBox.left + barBox.width / 2), behavior: reduce ? 'auto' : 'smooth' })
  }, [active])

  const laterText = (dish: Dish): string | undefined => {
    if (!servingNow || minute === undefined || !dish.window) return undefined
    const status = availability(dish.window, minute)
    if (status.now) return undefined
    const { from, tomorrow } = content.servingNow.unavailable
    return `${status.tomorrow ? tomorrow : from} ${clockLabel(status.startsAt)}`
  }

  /** With "Serving now" on, dishes served at this hour come first in their group; the others keep their order below. */
  const readyFirst = (list: Dish[]): Dish[] => {
    if (!servingNow || minute === undefined) return list
    const ready = (dish: Dish) => !dish.window || availability(dish.window, minute).now
    return [...list.filter(ready), ...list.filter((dish) => !ready(dish))]
  }

  const index = (variant: 'bar' | 'side') => (
    <nav
      aria-label={content.indexLabel}
      className={variant === 'bar' ? styles.bar : styles.side}
      data-print="hide"
    >
      <div ref={variant === 'bar' ? chipBar : undefined} className={styles.chips}>
        {content.chapters.map((chapter) => {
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
              {minute !== undefined && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={servingNow}
                  className={cx('type-label-md', styles.toggle, servingNow && styles.toggleOn)}
                  onClick={() => setServingNow((on) => !on)}
                >
                  <span className={styles.track} aria-hidden="true">
                    <span className={styles.thumb} />
                  </span>
                  {content.servingNow.label}
                </button>
              )}
              {servingNow && <p className={cx('type-label-sm', styles.hint)}>{content.servingNow.hint}</p>}
            </div>

            {content.chapters.map((chapter) => {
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
                        {readyFirst(group.dishes).map((dish) => (
                          <DishRow key={dish.id} dish={dish} later={laterText(dish)} nowMinute={servingNow ? minute : undefined} askLabel="Ask for today's price" onAdd={onAddDish} />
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
