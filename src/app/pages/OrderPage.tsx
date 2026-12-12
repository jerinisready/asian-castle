import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { ProximityHub } from '../../components/sections/ProximityHub/ProximityHub'
import { WhatsAppDispatch } from '../../components/sections/WhatsAppDispatch/WhatsAppDispatch'
import { dispatch, proximity } from '../../data/home'
import { pageHeads } from '../../data/pageContent'
import { sectionIds, site } from '../../data/site'
import type { PageContext } from './types'

export function OrderPage({ onAddItem }: PageContext) {
  return (
    <>
      <PageHeader content={pageHeads.order} />
      <WhatsAppDispatch id={sectionIds.directRing} content={dispatch} whatsappNumber={site.whatsappNumber} onAddItem={onAddItem} />
      <ProximityHub
        id={sectionIds.dispatchHub}
        content={proximity}
        parkingMapUrl={site.parkingMapUrl}
        whatsappNumber={site.whatsappNumber}
        partners={site.deliveryPartners}
      />
    </>
  )
}
