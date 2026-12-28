import { useEffect, useRef, useState } from 'react'
import { startSectionSnap } from '../../utils/scroll'
import styles from './HomePage.module.css'
import { Cuisines } from '../../components/sections/Cuisines/Cuisines'
import { SectionRail } from '../../components/ui/SectionRail/SectionRail'
import { Doors } from '../../components/sections/Doors/Doors'
import { EventsStrip } from '../../components/sections/EventsStrip/EventsStrip'
import { FindUs } from '../../components/sections/FindUs/FindUs'
import { Hero, type HeroMoment } from '../../components/sections/Hero/Hero'
import { NowServing } from '../../components/sections/NowServing/NowServing'
import { SignaturePot } from '../../components/sections/SignaturePot/SignaturePot'
import { Story } from '../../components/sections/Story/Story'
import { captionedPhotos, dish } from '../../data/dishes'
import { dayBoundaries, dayparts, seasons } from '../../data/moments'
import { skyScene } from '../../data/sky'
import { cuisines, doors, eventsStrip, findUs, hero, homeStory, nowServing, signature, signatureDishId } from '../../data/home'
import { menuItems } from '../../data/menu'
import { sectionIds, site } from '../../data/site'
import { visit } from '../../data/visit'
import { servingNow } from '../../utils/menu'
import {
  activeMoment,
  changeoverLine,
  shortTime,
  daypartLine,
  devDate,
  elsewhereLine,
  iftarLine,
  visitorIsElsewhere,
  weatherLead,
  weatherNoteLine,
} from '../../utils/moments'
import { sunTimes, zonedNow } from '../../utils/sky'
import type { PageContext } from './types'

/** The sections of this page, in order (they get a tick each on the gold thread). */
const railIds = [
  sectionIds.arrival,
  sectionIds.nowServing,
  sectionIds.signature, signatureDishId,
  sectionIds.cuisines,
  sectionIds.homeStory,
  sectionIds.doors,
  sectionIds.eventsStrip,
  sectionIds.findUs,
]

/** Which chapters "Now serving" draws from first: the dishes people come for, then starters, sweets and breakfast. */
const servingOrder = ['kerala', 'grill', 'chinatown', 'begin', 'sweet', 'morning', 'hot']

/** Home: the food first, then each moment hands the guest to the page that does the job. Section order lives here. */
export function HomePage({ hours, minute, weather, onAddItem, onAddDish }: PageContext) {
  // Sections rise into view as the guest scrolls to them (see global.css).
  useEffect(() => {
    document.documentElement.classList.add('arrivals')
    return () => document.documentElement.classList.remove('arrivals')
  }, [])
  // Cool drinks lead in the heat, hot cups and soups lead when it is cool or raining; otherwise the usual order.
  const { lead, kind } = weatherLead(weather)
  const order = [...lead, ...servingOrder.filter((chapter) => !lead.includes(chapter))]
  // Behind a shut door nothing is "now": show what comes out first when it opens, cups and breakfast.
  // Shown large, so only dishes with a photo, the favourites first, and none the hero or the signature already shows.
  const shownAbove = new Set([...hero.plates.groups.flatMap((group) => group.ids), signatureDishId])
  const rank = (id: string) => (nowServing.favourites.includes(id) ? nowServing.favourites.indexOf(id) : nowServing.favourites.length)
  const pictured = menuItems.filter((item) => item.image && !captionedPhotos.has(item.image) && !shownAbove.has(item.id)).sort((a, b) => rank(a.id) - rank(b.id))
  const dishes = (
    hours.open
      ? servingNow(pictured, order, minute, nowServing.limit)
      : servingNow(pictured, ['morning', 'hot'], dayBoundaries.breakfastFrom, nowServing.limit)
  ).map((item) => dish(item.id))
  const weatherNote = kind && hours.open ? weatherNoteLine(seasons.weatherNote[kind], weather) : undefined
  const change = changeoverLine({ minute, ...hours })
  const closedIntro = hours.open
    ? undefined
    : (hours.changeInDays > 0 ? nowServing.closed.introTomorrow : nowServing.closed.intro)
        .replace('{opens}', shortTime(hours.changeAt))
        .replace('{breakfast}', shortTime(dayBoundaries.breakfastFrom))

  // The hour's line (it changes only when the period does), the visitor-elsewhere note, and any occasion.
  const [elsewhere] = useState(() => visitorIsElsewhere(site.timeZone))
  const moment: HeroMoment = {
    line: daypartLine(dayparts, { minute, ...hours }),
    here: elsewhere ? elsewhereLine(dayparts, minute) : undefined,
  }
  const today = (import.meta.env.DEV && devDate(window.location.search)) || zonedNow(site.timeZone)
  const forced = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('moment') : null
  const season = forced ? seasons.moments.find((m) => m.id === forced) : activeMoment(seasons.moments, today)
  if (season) {
    const sunset = sunTimes(today.year, today.month, today.day, skyScene.latitude, skyScene.longitude).set
    moment.season = { moment: season, iftar: season.iftar ? iftarLine(seasons.iftarLine, sunset) : undefined }
  }
  // Each section fills the screen, and a scroll that rests more than a third into the next one finishes the move.
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => startSectionSnap(() => [...(page.current?.querySelectorAll<HTMLElement>(':scope > section') ?? [])]), [])
  return (
    <div ref={page} className={styles.screens}>
      <Hero id={sectionIds.arrival} content={hero} hours={hours} minute={minute} moment={moment} onAddDish={onAddDish} />
      <NowServing
        id={sectionIds.nowServing}
        content={nowServing}
        dishes={dishes}
        closedIntro={closedIntro}
        change={change}
        note={weatherNote}
        onAddDish={onAddDish}
      />
      <SignaturePot id={sectionIds.signature} content={signature} onAddItem={onAddItem} />
      <Cuisines id={sectionIds.cuisines} content={cuisines} />
      <Story id={sectionIds.homeStory} content={homeStory} />
      <Doors id={sectionIds.doors} content={doors} partners={site.deliveryPartners} />
      <EventsStrip id={sectionIds.eventsStrip} content={eventsStrip} />
      <FindUs id={sectionIds.findUs} content={findUs} visit={visit} site={site} hours={hours} />
      <SectionRail ids={railIds} />
    </div>
  )
}
