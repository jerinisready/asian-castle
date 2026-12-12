import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { IntegrityCode } from '../../components/sections/IntegrityCode/IntegrityCode'
import { integrity } from '../../data/home'
import { pageHeads } from '../../data/pageContent'

/** The kitchen's promises for now; the full story page is built in a later prompt. */
export function StoryPage() {
  return (
    <>
      <PageHeader content={pageHeads.story} />
      <IntegrityCode id="story-promise" content={integrity} />
    </>
  )
}
