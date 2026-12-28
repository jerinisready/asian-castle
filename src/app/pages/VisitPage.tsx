import { DayGauge } from '../../components/sections/DayGauge/DayGauge'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { Visit } from '../../components/sections/Visit/Visit'
import { pageHeads } from '../../data/pageContent'
import { site } from '../../data/site'
import { visit } from '../../data/visit'
import { useConcierge } from '../../features/concierge/ConciergeContext'
import type { PageContext } from './types'

/** Visit: hours with live status, address, parking, contact, a click-to-load map and the way to the FAQ. */
export function VisitPage({ hours, minute }: PageContext) {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader
        content={pageHeads.visit}
        aside={<DayGauge hours={hours!} minute={minute} />}
        actions={
          <ButtonLink href={site.parkingMapUrl} size="lg" external>
            <Icon name={visit.directions.icon} size="md" tone="accent" />
            <span>{visit.directions.label}</span>
          </ButtonLink>
        }
      />
      <Visit
        id="visit"
        content={visit}
        site={site}
        directionsUrl={site.parkingMapUrl}
        onAsk={() => concierge?.open('ask')}
      />
    </>
  )
}
