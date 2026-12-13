import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { IntegrityCode } from '../../components/sections/IntegrityCode/IntegrityCode'
import { Story } from '../../components/sections/Story/Story'
import { integrity } from '../../data/home'
import { pageHeads } from '../../data/pageContent'
import { story } from '../../data/story'

/** Our story: a few true paragraphs and a picture, then the standards the kitchen keeps. */
export function StoryPage() {
  return (
    <>
      <PageHeader content={pageHeads.story} />
      <Story id="story" content={story} />
      <IntegrityCode id="story-promise" content={integrity} />
    </>
  )
}
