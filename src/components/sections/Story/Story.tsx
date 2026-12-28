import { Fragment } from 'react'
import type { StoryContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { CoverImage } from '../../ui/CoverImage/CoverImage'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Story.module.css'

interface StoryProps {
  id: string
  content: StoryContent
}

/** A few short paragraphs and one picture. Dish and page names link on to the menu and events pages. */
export function Story({ id, content }: StoryProps) {
  return (
    <Section id={id} tone="surface" spacing="xl" aria-labelledby={`${id}-title`}>
      <Container className={styles.grid}>
        <figure className={cx(styles.picture, 'slow-drift')}>
          <CoverImage image={content.image} />
        </figure>
        <div className={styles.copy}>
          <div>
            <Eyebrow icon={content.eyebrow.icon} iconSize="md">
              {content.eyebrow.label}
            </Eyebrow>
            <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
              {content.title}
            </h2>
          </div>
          {content.paragraphs.map((paragraph, index) => (
            <p key={index} className={cx('type-body-lg', styles.paragraph)}>
              {paragraph.map((part, i) =>
                typeof part === 'string' ? (
                  <Fragment key={i}>{part}</Fragment>
                ) : (
                  <a key={i} href={part.href} className={styles.link}>
                    {part.text}
                  </a>
                ),
              )}
            </p>
          ))}
          <div className={styles.actions}>
            {content.actions.map((action, index) => (
              <ButtonLink key={action.href} href={action.href} variant={index === 0 ? 'primary' : 'secondary'}>
                <Icon name={action.icon} size="md" tone="accent" />
                <span>{action.label}</span>
              </ButtonLink>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
