import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { CommunityConnect } from '../../components/sections/CommunityConnect/CommunityConnect'
import { Reservation } from '../../components/sections/Reservation/Reservation'
import { community, reservation } from '../../data/home'
import type { PageContext } from './types'
import { pageHeads } from '../../data/pageContent'
import { concierge } from '../../data/concierge'
import { sectionIds, site } from '../../data/site'

export function ReservePage({ hours }: PageContext) {
  return (
    <>
      <PageHeader content={pageHeads.reserve} />
      <Reservation
        id={sectionIds.reservations}
        formId={sectionIds.reservationForm}
        content={reservation}
        whatsappNumber={site.whatsappNumber}
        timeZone={site.timeZone}
        concierge={concierge}
        open={hours.open}
      >
        <CommunityConnect content={community} instagram={site.instagram} />
      </Reservation>
    </>
  )
}
