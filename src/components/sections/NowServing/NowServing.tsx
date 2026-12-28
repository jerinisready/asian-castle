import type { Dish, NowServingContent } from '../../../data/types'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import { useFlip } from '../../../hooks/useFlip'
import { cx } from '../../../utils/cx'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { DishCard } from '../../ui/DishCard/DishCard'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './NowServing.module.css'

interface NowServingProps {
  id: string
  content: NowServingContent
  /** Dishes served at this hour, already chosen from the menu data. */
  dishes: Dish[]
  /** Set while closed: when it opens and what is served first. The dishes are then the first ones out. */
  closedIntro?: string
  /** "Lunch starts in 20 min", near a changeover. */
  change?: string
  /** Why the order is what it is (weather-led), when it is. */
  note?: string
  onAddDish: (dish: Dish) => void
}

/** A handful of dishes for this hour, large, with prices, and one way on to the whole menu. */
export function NowServing({ id, content, dishes, closedIntro, change, note, onAddDish }: NowServingProps) {
  const concierge = useConcierge()
  const closed = closedIntro !== undefined
  const list = useFlip<HTMLUListElement>()
  return (
    <Section id={id} tone="surface" spacing="xl" aria-labelledby={`${id}-title`}>
      <Container className={styles.inner}>
        <div>
          <Eyebrow icon={(closed ? content.closed : content).eyebrow.icon} iconSize="md">
            {(closed ? content.closed : content).eyebrow.label}
            {!closed && <span className="live-pulse" aria-hidden="true" />}
          </Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {closed ? content.closed.title : content.title}
          </h2>
          {closed && <p className={cx('type-body-md', styles.note)}>{closedIntro}</p>}
          {change && <p className={cx('type-label-md', styles.change)}>{change}</p>}
          {note && <p className={cx('type-body-sm', styles.note)}>{note}</p>}
        </div>
        {dishes.length > 0 ? (
          <ul ref={list} className={styles.shelf}>
            {dishes.map((dish) => (
              <li key={dish.id} data-flip={dish.id} className={cx(styles.plate, 'slow-drift')}>
                <DishCard dish={dish} variant="feature" onAdd={onAddDish} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={cx('type-body-lg', styles.none)}>{closed ? content.none.closed : content.none.open}</p>
        )}
        <div className={styles.actions}>
          {closed && (
            <Button variant="whatsapp" onClick={() => concierge?.open('order')}>
              <Icon name={content.closed.preorder.icon} size="md" />
              <span>{content.closed.preorder.label}</span>
            </Button>
          )}
          <ButtonLink href={content.action.href} variant="secondary">
            <Icon name={content.action.icon} size="md" tone="accent" />
            <span>{content.action.label}</span>
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}
