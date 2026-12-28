import { PolicyArt } from '../../components/sections/PolicyArt/PolicyArt'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Privacy } from '../../components/sections/Privacy/Privacy'
import { pageHeads } from '../../data/pageContent'
import { terms } from '../../data/terms'
import { useConcierge } from '../../features/concierge/ConciergeContext'

/** Terms for orders and bookings. */
export function TermsPage() {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader content={pageHeads.terms} aside={<PolicyArt art={terms.art!} />} />
      <Privacy id="terms" content={terms} onAsk={() => concierge?.open('ask')} />
    </>
  )
}
