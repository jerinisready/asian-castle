import type { CuisinesContent } from '../../../data/types'
import { menuItems } from '../../../data/menu'
import { cx } from '../../../utils/cx'
import { priceNumber } from '../../../utils/menu'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Cuisines.module.css'

interface CuisinesProps {
  id: string
  content: CuisinesContent
}

/** "34 dishes · from 1.50 AED", straight from the price list. */
function countLine(template: string, chapter: string): string {
  const items = menuItems.filter((item) => item.chapter === chapter)
  const prices = items.flatMap((item) => (item.price === 'ask' ? [] : [item.price]))
  return template.replace('{count}', String(items.length)).replace('{price}', priceNumber(Math.min(...prices)))
}

/** The many cuisines, shown as food: one large window for Kerala, four beside it, each into its part of the menu. */
export function Cuisines({ id, content }: CuisinesProps) {
  return (
    <Section id={id} tone="low" borders="top" spacing="xl" aria-labelledby={`${id}-title`}>
      <Container className={styles.inner}>
        <div>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
          <span className="gold-rule" aria-hidden="true" />
        </div>
        <ul className={styles.mosaic}>
          {content.tiles.map((tile) => (
            <li key={tile.chapter} className={styles.cell} data-chapter={tile.chapter}>
              <a href={tile.href} className={cx(styles.tile, tile.chapter === 'kerala' && 'slow-drift')}>
                <img src={tile.image.src} alt="" loading="lazy" decoding="async" className={styles.photo} />
                <span className={styles.words}>
                  <span className={cx('type-headline-sm', styles.name)}>{tile.title}</span>
                  <span className={cx('type-label-sm', styles.count)}>{countLine(content.countLabel, tile.chapter)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
