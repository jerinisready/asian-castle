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
}

/** Opening band of every page except Home. Transparent, so the living sky shows behind it. */
export function PageHeader({ content, actions }: PageHeaderProps) {
  return (
    <header className={styles.band} data-print="hide">
      <Container width="narrow" className={styles.inner}>
        <Eyebrow icon={content.eyebrow.icon} iconSize="md">
          {content.eyebrow.label}
        </Eyebrow>
        <h1 className={cx('type-headline-lg', styles.title)}>{content.title}</h1>
        <p className={cx('type-body-lg', styles.intro)}>{content.intro}</p>
        {actions && <div className={styles.actions}>{actions}</div>}
      </Container>
    </header>
  )
}
