import { shown } from '../../../utils/claims'
import type { DispatchContent, TableItem } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { concierge } from '../../../data/concierge'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { withRef } from '../../../utils/links'
import { AddButton } from '../../ui/AddButton/AddButton'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { SectionHeader } from '../../ui/SectionHeader/SectionHeader'
import styles from './WhatsAppDispatch.module.css'

interface WhatsAppDispatchProps {
  id: string
  content: DispatchContent
  onAddItem: (item: TableItem) => void
  /** Puts a dish on the order and opens it, where the name and time are asked for. */
  onOrderItem: (item: TableItem) => void
}

/** Order-direct offers, each opening a prefilled WhatsApp chat. */
export function WhatsAppDispatch({ id, content, onAddItem, onOrderItem }: WhatsAppDispatchProps) {
  const whatsapp = useWhatsApp()
  return (
    <Section id={id} tone="lowest" borders="both" aria-labelledby={`${id}-title`}>
      <Container className={styles.inner}>
        <SectionHeader
          gap="md"
          aside={
            <Button
              variant="whatsapp"
              size="lg"
              className={styles.cta}
              onClick={() => whatsapp.send(withRef(content.cta.message, concierge.intents.order.code))}
            >
              <Icon name={content.cta.icon} size="lg" />
              <span>{content.cta.label}</span>
            </Button>
          }
        >
          <Eyebrow icon={content.eyebrow.icon}>{content.eyebrow.label}</Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
          <p className={cx('type-body-md', styles.description)}>{content.description}</p>
        </SectionHeader>

        <div className={styles.grid}>
          {shown(content.offers).map((offer) => (
            <article key={offer.id} className={styles.offer}>
              <div className={styles.offerBody}>
                <div className={styles.offerHead}>
                  <span className={cx('type-label-sm', styles.tag, styles[`tag-${offer.tag.tone}`])}>
                    {offer.tag.label}
                  </span>
                  <span className={cx('type-headline-sm', styles.price)}>{offer.price}</span>
                </div>
                <h3 className={cx('type-headline-sm', styles.offerTitle)}>{offer.title}</h3>
                <p className={cx('type-body-sm', styles.offerDescription)}>{offer.description}</p>
                <ul className={cx('type-body-sm', styles.perks)}>
                  {offer.perks.map((perk) => (
                    <li key={perk}>• {perk}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.offerActions}>
                <Button
                  className={styles.offerCta}
                  onClick={() =>
                    offer.addItem
                      ? onOrderItem({ id: offer.id, ...offer.addItem })
                      : whatsapp.send(withRef(offer.action.message, concierge.intents.order.code))
                  }
                >
                  <Icon name={offer.action.icon} size="md" tone="accent" />
                  <span>{offer.action.label}</span>
                </Button>
                {offer.link && (
                  <ButtonLink href={offer.link.href} variant="quiet">
                    <span>{offer.link.label}</span>
                  </ButtonLink>
                )}
                {offer.addItem && (
                  <AddButton
                    className={styles.add}
                    itemKey={offer.id}
                    label={`Add ${offer.addItem.name} to your table order`}
                    onAdd={() => offer.addItem && onAddItem({ id: offer.id, ...offer.addItem })}
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  )
}
