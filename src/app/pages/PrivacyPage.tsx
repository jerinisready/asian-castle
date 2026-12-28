import { PolicyArt } from '../../components/sections/PolicyArt/PolicyArt'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Privacy } from '../../components/sections/Privacy/Privacy'
import { pageHeads } from '../../data/pageContent'
import { privacy } from '../../data/privacy'
import { useConcierge } from '../../features/concierge/ConciergeContext'

/** Privacy and allergens. */
export function PrivacyPage() {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader content={pageHeads.privacy} aside={<PolicyArt art={privacy.art!} />} />
      <Privacy id="privacy" content={privacy} onAsk={() => concierge?.open('ask')} />
    </>
  )
}
