import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Privacy } from '../../components/sections/Privacy/Privacy'
import { pageHeads } from '../../data/pageContent'
import { privacy } from '../../data/privacy'
import { site } from '../../data/site'
import { useConcierge } from '../../features/concierge/ConciergeContext'

/** Privacy and allergens. */
export function PrivacyPage() {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader content={pageHeads.privacy} />
      <Privacy id="privacy" content={privacy} phoneDial={site.phone.dial} onAsk={() => concierge?.open('ask')} />
    </>
  )
}
