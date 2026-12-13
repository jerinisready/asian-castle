import type { Dish, NowServingContent } from '../../../data/types'
import { useFlip } from '../../../hooks/useFlip'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { DishRow } from '../../ui/DishRow/DishRow'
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
  /** The kitchen is open, so a gap in the list means "ask us" rather than "closed". */
  open: boolean
  /** Why the order is what it is (weather-led), when it is. */
  note?: string
  onAddDish: (dish: Dish) => void
}

/** A handful of dishes for this hour, with prices, and one way on to the whole menu. */
export function NowServing({ id, content, dishes, open, note, onAddDish }: NowServingProps) {
  const list = useFlip<HTMLUListElement>()
  return (
    <Section id={id} tone="surface" aria-labelledby={`${id}-title`}>
      <Container width="narrow" className={styles.inner}>
        <div>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
          {note && <p className={cx('type-body-sm', styles.note)}>{note}</p>}
        </div>
        {dishes.length > 0 ? (
          <ul ref={list} className={styles.list}>
            {dishes.map((dish) => (
              <DishRow key={dish.id} dish={dish} askLabel={content.askLabel} onAdd={onAddDish} />
            ))}
          </ul>
        ) : (
          <p className={cx('type-body-lg', styles.none)}>{open ? content.none.open : content.none.closed}</p>
        )}
        <ButtonLink href={content.action.href} variant="secondary" className={styles.action}>
          <Icon name={content.action.icon} size="md" tone="accent" />
          <span>{content.action.label}</span>
        </ButtonLink>
      </Container>
    </Section>
  )
}
