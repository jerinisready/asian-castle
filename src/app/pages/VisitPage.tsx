import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { Container } from '../../components/ui/Section/Container'
import { Section } from '../../components/ui/Section/Section'
import { Visit } from '../../components/sections/Visit/Visit'
import { pageHeads } from '../../data/pageContent'
import { site } from '../../data/site'
import { visit } from '../../data/visit'
import { useConcierge } from '../../features/concierge/ConciergeContext'
import type { PageContext } from './types'

/** Visit: hours with live status, address, parking, contact, a click-to-load map and the way to the FAQ. */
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
      <Section tone="surface" aria-label={visit.faqLink.label}>
        <Container width="narrow">
          <ButtonLink href={visit.faqLink.href} variant="secondary">
            <Icon name={visit.faqLink.icon} size="md" tone="accent" />
            <span>{visit.faqLink.label}</span>
          </ButtonLink>
        </Container>
      </Section>
    </>
  )
}
