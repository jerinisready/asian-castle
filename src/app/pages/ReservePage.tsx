import { ArchPhoto } from '../../components/sections/PhotoStrip/ArchPhoto'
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
      <PageHeader
        content={pageHeads.reserve}
        aside={<ArchPhoto dishId="chicken-paal-kaanthari" caption={`${hours.open ? 'Open now' : 'Closed now'} · ${hours.timeLabel}`} />}
      />
      <Reservation
        id={sectionIds.reservations}
        formId={sectionIds.reservationForm}
        content={reservation}
        concierge={concierge}
        open={hours.open}
      >
        <CommunityConnect content={community} instagram={site.instagram} />
      </Reservation>
    </>
  )
}
