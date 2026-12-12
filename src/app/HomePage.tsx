import { useCallback, useId, useState } from 'react'
import { SiteFooter } from '../components/layout/SiteFooter/SiteFooter'
import { SiteHeader } from '../components/layout/SiteHeader/SiteHeader'
import { SkipLink } from '../components/layout/SkipLink/SkipLink'
import { ChefSelections } from '../components/sections/ChefSelections/ChefSelections'
import { CommunityConnect } from '../components/sections/CommunityConnect/CommunityConnect'
import { Hero } from '../components/sections/Hero/Hero'
import { IntegrityCode } from '../components/sections/IntegrityCode/IntegrityCode'
import { MenuRegistry } from '../components/sections/MenuRegistry/MenuRegistry'
import { ProximityHub } from '../components/sections/ProximityHub/ProximityHub'
import { Reservation } from '../components/sections/Reservation/Reservation'
import { SignaturePot } from '../components/sections/SignaturePot/SignaturePot'
import { WhatsAppDispatch } from '../components/sections/WhatsAppDispatch/WhatsAppDispatch'
import { chefSelections, menuRegistry } from '../data/dishes'
import { community, dispatch, hero, integrity, proximity, reservation, signature, tableOrderCopy } from '../data/home'
import { skyDebug, skyScene } from '../data/sky'
import { footer, header, sectionIds, site } from '../data/site'
import type { Dish } from '../data/types'
import { useAmbientAudio } from '../features/ambient-audio/useAmbientAudio'
import { isDebugMode } from '../features/debug/isDebugMode'
import { SkyDebugPanel } from '../features/debug/SkyDebugPanel'
import { TableOrderSheet } from '../features/table-order/TableOrderSheet'
import { TableOrderToast } from '../features/table-order/TableOrderToast'
import { useTableOrder } from '../features/table-order/useTableOrder'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../features/theme/useTheme'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { useWeather } from '../hooks/useWeather'
import { navSectionIds } from '../utils/nav'
import { publicHolidays } from '../data/holidays'
import { formatMinute, parseHourOverride } from '../utils/sky'
import { isLateHour } from '../utils/hours'

const HOURS_RULES = { schedule: site.openingSchedule, holidayWindow: site.publicHolidayWindow, holidays: publicHolidays }

/** Sections the nav tracks while scrolling (stable, so the observer is created once). */
const TRACKED_SECTIONS = navSectionIds(header.nav)

/** Composes the homepage from content + sections. Section order lives here. */
export function HomePage() {
  const { itemCount, addItem } = useTableOrder()
  const activeSection = useActiveSection(TRACKED_SECTIONS, sectionIds.arrival)
  const [orderOpen, setOrderOpen] = useState(false)
  const orderSheetId = useId()
  const closeOrder = useCallback(() => setOrderOpen(false), [])
  const [debugMinute, setDebugMinute] = useState<number | null>(() =>
    import.meta.env.DEV ? parseHourOverride(new URLSearchParams(window.location.search).get('hour')) : null,
  )
  const [debug] = useState(isDebugMode)
  const weather = useWeather(skyScene.latitude, skyScene.longitude)
  const openNow = useOpenStatus(HOURS_RULES, site.timeZone)
  const hours = {
    open: openNow.open,
    late: isLateHour(openNow, openNow.minute),
    timeLabel: `${openNow.open ? hero.showcase.status.closesPrefix : hero.showcase.status.opensPrefix} ${formatMinute(openNow.changeAt)}`,
  }
  const { mode: themeMode, cycle: cycleTheme } = useTheme(site.timeZone, skyScene.latitude, skyScene.longitude, debugMinute)
  const music = useAmbientAudio(site.ambientAudio.sources, site.ambientAudio.volume)

  const addDish = (dish: Dish) => dish.price !== 'ask' && addItem({ id: dish.id, name: dish.name, price: dish.price })

  return (
    <>
      {debug && (
        <SkyDebugPanel
          content={skyDebug}
          timeZone={site.timeZone}
          latitude={skyScene.latitude}
          longitude={skyScene.longitude}
          minute={debugMinute}
          onMinuteChange={setDebugMinute}
        />
      )}
      <SkipLink href={header.skipLink.href} label={header.skipLink.label} />
      <SiteHeader
        site={site}
        content={header}
        activeId={activeSection}
        cartCount={itemCount}
        homeHref={`#${sectionIds.arrival}`}
        onOpenCart={() => setOrderOpen(true)}
        cartSheetId={orderSheetId}
        sound={{ playing: music.playing, onToggle: music.toggle }}
        theme={{ mode: themeMode, onCycle: cycleTheme }}
      />

      <main>
        <Hero
          id={sectionIds.arrival}
          content={hero}
          whatsappNumber={site.whatsappNumber}
          hours={hours}
          sky={{ content: skyScene, timeZone: site.timeZone, minuteOverride: debugMinute, weather }}
        />
        <IntegrityCode id={sectionIds.integrity} content={integrity} />
        <SignaturePot id={sectionIds.signature} content={signature} onAddItem={addItem} />
        <ChefSelections id={sectionIds.chefSelections} content={chefSelections} onAddDish={addDish} />
        <MenuRegistry id={sectionIds.menu} content={menuRegistry} onAddDish={addDish} />
        <WhatsAppDispatch
          id={sectionIds.directRing}
          content={dispatch}
          whatsappNumber={site.whatsappNumber}
          onAddItem={addItem}
        />
        <ProximityHub
          id={sectionIds.dispatchHub}
          content={proximity}
          parkingMapUrl={site.parkingMapUrl}
          whatsappNumber={site.whatsappNumber}
          partners={site.deliveryPartners}
        />
        <Reservation
          id={sectionIds.reservations}
          formId={sectionIds.reservationForm}
          content={reservation}
          whatsappNumber={site.whatsappNumber}
          timeZone={site.timeZone}
        >
          <CommunityConnect content={community} instagram={site.instagram} />
        </Reservation>
      </main>

      <SiteFooter site={site} content={footer} />
      <TableOrderToast />
      <TableOrderSheet
        id={orderSheetId}
        open={orderOpen}
        onClose={closeOrder}
        content={tableOrderCopy}
        whatsappNumber={site.whatsappNumber}
      />
    </>
  )
}
