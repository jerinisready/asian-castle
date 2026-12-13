import { useEffect } from 'react'
import { SectionRail } from '../../components/ui/SectionRail/SectionRail'
import { SnapContext } from '../../components/ui/Section/SnapContext'
import { ChefSelections } from '../../components/sections/ChefSelections/ChefSelections'
import { Doors } from '../../components/sections/Doors/Doors'
import { EventsStrip } from '../../components/sections/EventsStrip/EventsStrip'
import { FindUs } from '../../components/sections/FindUs/FindUs'
import { Hero } from '../../components/sections/Hero/Hero'
import { NowServing } from '../../components/sections/NowServing/NowServing'
import { SignaturePot } from '../../components/sections/SignaturePot/SignaturePot'
import { Story } from '../../components/sections/Story/Story'
import { chefSelections, dish } from '../../data/dishes'
import { doors, eventsStrip, findUs, hero, homeStory, nowServing, signature } from '../../data/home'
import { menuItems } from '../../data/menu'
import { sectionIds, site } from '../../data/site'
import { visit } from '../../data/visit'
import { pageHref } from '../../utils/links'
import { servingNow } from '../../utils/menu'
import type { PageContext } from './types'

/** The sections of this page, in order (they get a tick each on the gold thread). */
const railIds = [
  sectionIds.arrival,
  sectionIds.nowServing,
  sectionIds.signature,
  sectionIds.chefSelections,
  sectionIds.homeStory,
  sectionIds.doors,
  sectionIds.eventsStrip,
  sectionIds.findUs,
]

/** Which chapters "Now serving" draws from first: the dishes people come for, then starters, sweets and breakfast. */
const servingOrder = ['kerala', 'grill', 'chinatown', 'begin', 'sweet', 'morning', 'hot']

/** Home: seven calm moments. Each hands the guest to the page that does the job. Section order lives here. */
export function HomePage({ hours, minute, onAddItem, onAddDish }: PageContext) {
  // The home page is read one moment at a time: each section fills the screen and scrolling steps to the next.
  useEffect(() => {
    document.documentElement.classList.add('snap-sections')
    return () => document.documentElement.classList.remove('snap-sections')
  }, [])
  const dishes = servingNow(menuItems, servingOrder, minute, nowServing.limit).map((item) => dish(item.id))
  return (
    <SnapContext.Provider value>
      <Hero id={sectionIds.arrival} content={hero} hours={hours} compact />
      <NowServing id={sectionIds.nowServing} content={nowServing} dishes={dishes} open={hours.open} onAddDish={onAddDish} />
      <SignaturePot id={sectionIds.signature} content={signature} onAddItem={onAddItem} />
      <ChefSelections
        id={sectionIds.chefSelections}
        content={chefSelections}
        onAddDish={onAddDish}
        limit={2}
        action={{ icon: 'menu_book', label: 'See the Full Menu', href: pageHref('/menu') }}
      />
      <Story id={sectionIds.homeStory} content={homeStory} />
      <Doors id={sectionIds.doors} content={doors} partners={site.deliveryPartners} />
      <EventsStrip id={sectionIds.eventsStrip} content={eventsStrip} />
      <FindUs id={sectionIds.findUs} content={findUs} visit={visit} site={site} hours={hours} />
      <SectionRail ids={railIds} />
    </SnapContext.Provider>
  )
}
