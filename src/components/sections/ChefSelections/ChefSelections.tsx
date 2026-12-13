import type { ChefSelectionsContent, Dish, LinkAction } from '../../../data/types'
import { claimMark, isShown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { DishCard } from '../../ui/DishCard/DishCard'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { SectionHeader } from '../../ui/SectionHeader/SectionHeader'
import styles from './ChefSelections.module.css'

interface ChefSelectionsProps {
  /** Anchor id for in-page navigation. */
  id?: string
  content: ChefSelectionsContent
  onAddDish: (dish: Dish) => void
  /** Show only the first few dishes (the rest are on the menu). */
  limit?: number
  /** One link on to the page with the rest. */
  action?: LinkAction
}

export function ChefSelections({ id, content, onAddDish, limit, action }: ChefSelectionsProps) {
  return (
    <Section id={id} tone="low" borders="top" aria-labelledby="chef-selections-title">
      <Container className={styles.inner}>
        <SectionHeader
          aside={
            isShown(content.badge) ? (
              <p className={cx('type-label-sm', styles.badge)} {...claimMark(content.badge)}>
                <Icon name={content.badge.icon} size="md" />
                <span>{content.badge.label}</span>
              </p>
            ) : undefined
          }
        >
          <Eyebrow icon={content.eyebrow.icon}>{content.eyebrow.label}</Eyebrow>
          <h2 id="chef-selections-title" className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
          <p className={cx('type-body-md', styles.description)}>{content.description}</p>
        </SectionHeader>

        <div className={cx(styles.grid, limit !== undefined && styles.partial)}>
          {content.dishes.slice(0, limit).map((dish) => (
            <DishCard key={dish.id} dish={dish} variant="feature" onAdd={onAddDish} />
          ))}
        </div>
        {action && (
          <ButtonLink href={action.href} variant="secondary" className={styles.action}>
            <Icon name={action.icon} size="md" tone="accent" />
            <span>{action.label}</span>
          </ButtonLink>
        )}
      </Container>
    </Section>
  )
}
