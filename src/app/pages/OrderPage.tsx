import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { ProximityHub } from '../../components/sections/ProximityHub/ProximityHub'
import { WhatsAppDispatch } from '../../components/sections/WhatsAppDispatch/WhatsAppDispatch'
import { Eyebrow } from '../../components/ui/Eyebrow/Eyebrow'
import { Container } from '../../components/ui/Section/Container'
import { Section } from '../../components/ui/Section/Section'
import { concierge } from '../../data/concierge'
import { dispatch, proximity, reservation, tableOrderCopy } from '../../data/home'
import { pageHeads } from '../../data/pageContent'
import { sectionIds, site } from '../../data/site'
import { ConciergeForm } from '../../features/concierge/ConciergeForm'
import conciergeStyles from '../../features/concierge/Concierge.module.css'
import { useTableOrder } from '../../features/table-order/useTableOrder'
import { cx } from '../../utils/cx'
import type { PageContext } from './types'

/** Order: the table order as a written message, delivery or pickup, the usual offers, and the delivery apps. */
export function OrderPage({ onAddItem, onOpenOrder, hours, pageId }: PageContext) {
  const { lines } = useTableOrder()
  return (
    <>
      <PageHeader content={pageHeads.order} />
      <Section id={sectionIds.orderDesk} tone="surface" aria-labelledby={`${sectionIds.orderDesk}-title`}>
        <Container width="narrow" className={conciergeStyles.deskHead}>
          <div>
            <Eyebrow icon={concierge.intents.order.icon} iconSize="md">
              {concierge.intents.order.label}
            </Eyebrow>
            <h2 id={`${sectionIds.orderDesk}-title`} className={cx('type-headline-lg', conciergeStyles.deskTitle)}>
              {concierge.title}
            </h2>
          </div>
          <ConciergeForm
            intent="order"
            content={concierge}
            reservation={reservation}
            orderTemplate={tableOrderCopy.whatsappMessage}
            lines={lines}
            pageId={pageId}
            timeZone={site.timeZone}
            open={hours.open}
            onChangeOrder={onOpenOrder}
            showPreview={false}
          />
        </Container>
      </Section>
      <WhatsAppDispatch
        id={sectionIds.directRing}
        content={dispatch}
        onAddItem={onAddItem}
        onOrderItem={(item) => {
          if (!lines.some((line) => line.key === item.id)) onAddItem(item)
          onOpenOrder()
        }}
      />
      <ProximityHub
        id={sectionIds.dispatchHub}
        content={proximity}
        parkingMapUrl={site.parkingMapUrl}
        partners={site.deliveryPartners}
      />
    </>
  )
}
