import type { PageLinksContent } from '../../../data/types'
import { pages } from '../../../data/pages'
import { cx } from '../../../utils/cx'
import { pageHref } from '../../../utils/links'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './PageLinks.module.css'

interface PageLinksProps {
  content: PageLinksContent
  /** Pages to leave out, e.g. the one the visitor is on. */
  omit?: string[]
}

/** A quiet list of the other pages, for the end of a page. */
export function PageLinks({ content, omit = [] }: PageLinksProps) {
  const links = content.links.filter((link) => !omit.includes(link.id))
  return (
    <Section tone="low" spacing="xl" aria-label={content.title}>
      <Container className={styles.inner}>
        <div>
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 className={cx('type-headline-md', styles.title)}>{content.title}</h2>
        </div>
        <ul className={styles.list}>
          {links.map((link) => (
            <li key={link.id}>
              <a href={pageHref(pages.find((page) => page.id === link.id)?.path ?? '/')} className={styles.link}>
                <Icon name={link.icon} size="xl" tone="accent" />
                <span className={styles.text}>
                  <span className={cx('type-headline-sm', styles.label)}>{link.label}</span>
                  <span className={cx('type-body-sm', styles.description)}>{link.description}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
