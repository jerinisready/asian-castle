import { PolicyArt } from '../../components/sections/PolicyArt/PolicyArt'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Privacy } from '../../components/sections/Privacy/Privacy'
import { foodSafety } from '../../data/foodSafety'
import { pageHeads } from '../../data/pageContent'
import { useConcierge } from '../../features/concierge/ConciergeContext'

/** Food safety, packed food and allergens. */
export function FoodSafetyPage() {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader content={pageHeads.foodSafety} aside={<PolicyArt art={foodSafety.art!} />} />
      <Privacy id="food-safety" content={foodSafety} onAsk={() => concierge?.open('ask')} />
    </>
  )
}
