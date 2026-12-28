import { useEffect, useState } from 'react'
import { OrderRoutes, type OrderRoute } from '../../components/sections/OrderRoutes/OrderRoutes'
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

/** Old links to a part of this page open the route that holds it. */
const routeFor = (hash: string): OrderRoute | null =>
  hash === `#${sectionIds.dispatchHub}` ? 'apps' : hash === `#${sectionIds.orderDesk}` || hash === `#${sectionIds.directRing}` ? 'whatsapp' : null

/** Order: the table order as a written message, delivery or pickup, the usual offers, and the delivery apps. */
export function OrderPage({ onAddItem, onOpenOrder, hours, pageId }: PageContext) {
  const { lines } = useTableOrder()
  const [route, setRoute] = useState<OrderRoute>(() => routeFor(window.location.hash) ?? 'whatsapp')
  useEffect(() => {
    const follow = () => {
      const next = routeFor(window.location.hash)
      if (!next) return
      setRoute(next)
      // The part was hidden when the browser tried to scroll to it.
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])
  return (
    <>
      <PageHeader content={pageHeads.order}>
        <OrderRoutes value={route} onChange={setRoute} />
      </PageHeader>
      <div hidden={route !== 'whatsapp'}>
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
      </div>
      <div hidden={route !== 'apps'}>
      <ProximityHub
        id={sectionIds.dispatchHub}
        content={proximity}
        parkingMapUrl={site.parkingMapUrl}
        partners={site.deliveryPartners}
      />
      </div>
    </>
  )
}
