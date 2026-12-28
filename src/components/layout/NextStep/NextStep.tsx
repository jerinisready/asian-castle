import { nextSteps } from '../../../data/pageContent'
import type { PageId } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import styles from './NextStep.module.css'

/** One clear way on from the end of a page, chosen for what the guest has just read. */
export function NextStep({ page }: { page: PageId }) {
  const step = page === 'home' ? undefined : nextSteps[page]
  if (!step) return null
  return (
    <aside className={styles.band} aria-label={step.line} data-print="hide">
      <Container width="narrow" className={styles.inner}>
        <p className={cx('type-headline-md', styles.line)}>{step.line}</p>
        <div className={styles.links}>
          {step.links.map((link, index) => (
            <ButtonLink key={link.href} href={link.href} variant={index === 0 ? 'primary' : 'secondary'}>
              <Icon name={link.icon} size="md" tone="accent" />
              <span>{link.label}</span>
            </ButtonLink>
          ))}
        </div>
      </Container>
    </aside>
  )
}
