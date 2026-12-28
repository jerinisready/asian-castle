import type { ReactNode } from 'react'
import type { PageHead } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Container } from '../../ui/Section/Container'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
  content: PageHead
  /** Buttons under the intro. */
  actions?: ReactNode
  /** On phones, drop the intro so what the page is for shows on the first screen. */
  compact?: boolean
  /** The page's own picture or instrument, beside the words on wide screens. */
  aside?: ReactNode
  /** The page's own controls, across the full width under the words. */
  children?: ReactNode
}

/** Opening band of every page except Home. Transparent, so the living sky shows behind it. */
export function PageHeader({ content, actions, compact, aside, children }: PageHeaderProps) {
  return (
    <header className={cx(styles.band, compact && styles.compact)} data-print="hide">
      <Container width="narrow" className={cx(styles.inner, aside ? styles.split : undefined)}>
        <div className={styles.words}>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h1 className={cx('type-headline-lg', styles.title)}>{content.title}</h1>
          <p className={cx('type-body-lg', styles.intro)}>{content.intro}</p>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
        {aside && <div className={styles.aside}>{aside}</div>}
        {children && <div className={styles.extra}>{children}</div>}
      </Container>
    </header>
  )
}
