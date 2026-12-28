import type { DeliveryPartner, DoorsContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { PartnerChip } from '../../ui/PartnerChip/PartnerChip'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Doors.module.css'

interface DoorsProps {
  id: string
  content: DoorsContent
  partners: DeliveryPartner[]
}

/** Two equal doors, dine in and take home, with the delivery apps in small type below. */
export function Doors({ id, content, partners }: DoorsProps) {
  return (
    <Section id={id} tone="low" borders="both" spacing="xl" aria-labelledby={`${id}-title`}>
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
        <div className={styles.doors}>
          {content.doors.map((door) => (
            <div key={door.title} className={styles.door} data-glow>
              <div className={cx(styles.frame, 'slow-drift')}>
                <img src={door.image.src} alt={door.image.alt} loading="lazy" decoding="async" className={styles.photo} />
              </div>
              <h3 className={cx('type-headline-md', styles.doorTitle)}>{door.title}</h3>
              <p className={cx('type-body-md', styles.text)}>{door.text}</p>
              <ButtonLink href={door.action.href} className={styles.doorAction}>
                <Icon name={door.action.icon} size="md" tone="accent" />
                <span>{door.action.label}</span>
              </ButtonLink>
            </div>
          ))}
        </div>
        <div className={styles.partners}>
          <span className={cx('type-label-sm', styles.text)}>{content.partnersLabel}</span>
          {partners.map((partner) => (
            <PartnerChip key={partner.name} partner={partner} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
