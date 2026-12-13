import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { EventsFaq } from '../../components/sections/Events/EventsFaq'
import { Visit } from '../../components/sections/Visit/Visit'
import { pageHeads } from '../../data/pageContent'
import { site } from '../../data/site'
import { visit } from '../../data/visit'
import { useConcierge } from '../../features/concierge/ConciergeContext'
import type { PageContext } from './types'

/** Visit: hours with live status, address, parking, contact, a click-to-load map and a few answers. */
export function VisitPage({ hours }: PageContext) {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader content={pageHeads.visit} />
      <Visit
        id="visit"
        content={visit}
        site={site}
        hours={hours}
        directionsUrl={site.parkingMapUrl}
        onAsk={() => concierge?.open('ask')}
      />
      <EventsFaq content={visit.faq} />
    </>
  )
}
