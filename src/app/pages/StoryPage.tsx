import { DayTimeline } from '../../components/sections/DayTimeline/DayTimeline'
import { Founders } from '../../components/sections/PolicyArt/Founders'
import type { PageContext } from './types'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { IntegrityCode } from '../../components/sections/IntegrityCode/IntegrityCode'
import { Story } from '../../components/sections/Story/Story'
import { integrity } from '../../data/home'
import { pageHeads } from '../../data/pageContent'
import { story } from '../../data/story'

/** Our story: a few true paragraphs and a picture, then the standards the kitchen keeps. */
export function StoryPage({ minute }: PageContext) {
  return (
    <>
      <PageHeader content={pageHeads.story}>
        <Founders />
      </PageHeader>
      <Story id="story" content={story} />
      <DayTimeline minute={minute} />
      <IntegrityCode id="story-promise" content={integrity} />
    </>
  )
}
