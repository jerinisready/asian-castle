import { Suspense, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { SkyScene } from '../components/effects/SkyScene/SkyScene'
import { SiteFooter } from '../components/layout/SiteFooter/SiteFooter'
import { SiteHeader } from '../components/layout/SiteHeader/SiteHeader'
import { LanguageOffer } from '../components/ui/LanguageOffer/LanguageOffer'
import { SkipLink } from '../components/layout/SkipLink/SkipLink'
import { concierge } from '../data/concierge'
import { WhatsAppProvider } from '../features/whatsapp/WhatsAppProvider'
import { hero, reservation, tableOrderCopy } from '../data/home'
import { skyDebug, skyScene } from '../data/sky'
import { footer, header, sectionIds, site } from '../data/site'
import type { Dish } from '../data/types'
import { useAmbientAudio } from '../features/ambient-audio/useAmbientAudio'
import { isDebugMode } from '../features/debug/isDebugMode'
import { SkyDebugPanel } from '../features/debug/SkyDebugPanel'
import { TableOrderSheet } from '../features/table-order/TableOrderSheet'
import { OrderFab } from '../features/table-order/OrderFab'
import { TableOrderToast } from '../features/table-order/TableOrderToast'
import { useTableOrder } from '../features/table-order/useTableOrder'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../features/theme/useTheme'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { useWeather } from '../hooks/useWeather'
import { navSectionIds } from '../utils/nav'
import { pageHref } from '../utils/links'
import styles from './Shell.module.css'
import { BulkPage, HomePage, MenuPage, OrderPage, ReservePage, StoryPage, VisitPage, PrivacyPage } from './pages'
import { preloadPages } from './pages/preloadPages'
import { startPointerEffects } from '../utils/motion'
import { ConciergeContext } from '../features/concierge/ConciergeContext'
import { ConciergeSheet } from '../features/concierge/ConciergeSheet'
import type { ConciergeIntent } from '../data/types'
import { useRoute } from './router'
import { ui } from '../data/ui'
import { ARABIC_REVIEWED } from '../i18n/status'
import { isRtl, pagePathIn } from '../utils/locale'
import { publicHolidays } from '../data/holidays'
import { formatMinute, parseHourOverride, zonedNow } from '../utils/sky'
import { isLateHour, openStatus } from '../utils/hours'

const HOURS_RULES = { schedule: site.openingSchedule, holidayWindow: site.publicHolidayWindow, holidays: publicHolidays }

/** Sections the nav tracks while scrolling (stable, so the observer is created once). */
const TRACKED_SECTIONS = navSectionIds(header.nav)

const PAGE_VIEWS = {
  home: HomePage,
  menu: MenuPage,
  order: OrderPage,
  reserve: ReservePage,
  bulk: BulkPage,
  story: StoryPage,
  visit: VisitPage,
  privacy: PrivacyPage,
}

/**
 * The shell: header, navigation, sky, footer and table order are mounted once and stay while the page changes.
 * The page itself (from the URL hash) renders inside <main>.
 */
export function Shell() {
  const route = useRoute()
  // The same page in the other language (a plain link: it loads that address).
  const other = isRtl ? ui.otherLanguage : ui.language
  // English pages offer Arabic only once it has been reviewed (see i18n/status.ts); development always shows it.
  const language = !isRtl && !(import.meta.env.DEV || ARABIC_REVIEWED) ? undefined : { href: pagePathIn(isRtl ? 'en' : 'ar', route.page.path) + (route.anchor ? `#${route.anchor}` : ''), ...other }
  const { page } = route
  const { itemCount, addItem, lines } = useTableOrder()
  const [conciergeOpen, setConciergeOpen] = useState(false)
  const [conciergeIntent, setConciergeIntent] = useState<ConciergeIntent>('ask')
  const conciergeApi = useMemo(
    () => ({
      open: (intent: ConciergeIntent = 'ask') => {
        setConciergeIntent(intent)
        setConciergeOpen(true)
      },
    }),
    [],
  )
  const activeSection = useActiveSection(TRACKED_SECTIONS, sectionIds.arrival, page.id)
  const currentNavId = page.id === 'home' ? activeSection : page.id
  const pageChanged = useRef(false)
  const [orderOpen, setOrderOpen] = useState(false)
  const orderSheetId = useId()
  const closeOrder = useCallback(() => setOrderOpen(false), [])
  const [debugMinute, setDebugMinute] = useState<number | null>(() =>
    import.meta.env.DEV ? parseHourOverride(new URLSearchParams(window.location.search).get('hour')) : null,
  )
  const [debug] = useState(isDebugMode)
  const weather = useWeather(skyScene.latitude, skyScene.longitude)
  const openNow = useOpenStatus(HOURS_RULES, site.timeZone)
  // With the dev hour override, open or closed follows the pretended hour too (so every hour can be tried).
  const status = debugMinute === null ? openNow : { ...openStatus(HOURS_RULES, zonedNow(site.timeZone), debugMinute), minute: debugMinute }
  const hours = {
    open: status.open,
    late: isLateHour(status, status.minute),
    timeLabel: `${status.open ? hero.showcase.status.closesPrefix : hero.showcase.status.opensPrefix} ${formatMinute(status.changeAt)}`,
    changeAt: status.changeAt,
    changeInDays: status.changeInDays,
  }
  const { mode: themeMode, cycle: cycleTheme } = useTheme(site.timeZone, skyScene.latitude, skyScene.longitude, debugMinute)
  const music = useAmbientAudio(site.ambientAudio.sources, site.ambientAudio.volume)

  /** Per page: tab title and description, scroll to top (or to the anchor), and focus the page heading. */
  useEffect(() => startPointerEffects(), [])
  useEffect(() => preloadPages(), [])

  useEffect(() => {
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
  }, [page])

  const lastPage = useRef(page.id)
  useEffect(() => {
    const switched = lastPage.current !== page.id
    lastPage.current = page.id
    const anchorEl = route.anchor ? document.getElementById(route.anchor) : null
    if (anchorEl) {
      anchorEl.scrollIntoView({ behavior: switched ? 'instant' : 'auto' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Not on the first load: the heading is only focused when the visitor moved to another page.
    if (pageChanged.current) {
      const heading = document.querySelector<HTMLElement>('main h1')
      heading?.setAttribute('tabindex', '-1')
      heading?.focus({ preventScroll: true })
    }
    pageChanged.current = true
  }, [route, page.id])

  const addDish = (dish: Dish) => dish.price !== 'ask' && addItem({ id: dish.id, name: dish.name, price: dish.price })

  const View = PAGE_VIEWS[page.id]

  return (
    <WhatsAppProvider number={site.whatsappNumber}>
    <ConciergeContext.Provider value={conciergeApi}>
    <div className={styles.shell}>
      <div className={styles.sky} aria-hidden="true" data-print="hide">
        <SkyScene content={skyScene} timeZone={site.timeZone} minuteOverride={debugMinute} weather={weather} />
      </div>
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
      <span className={`${styles.thread} ${styles.threadStart}`} aria-hidden="true" data-print="hide" />
      <span className={`${styles.thread} ${styles.threadEnd}`} aria-hidden="true" data-print="hide" />
      <SkipLink href={header.skipLink.href} label={header.skipLink.label} />
      <SiteHeader
        site={site}
        content={header}
        activeId={currentNavId}
        cartCount={itemCount}
        homeHref={pageHref('/')}
        onOpenCart={() => setOrderOpen(true)}
        cartSheetId={orderSheetId}
        sound={{ playing: music.playing, onToggle: music.toggle }}
        theme={{ mode: themeMode, onCycle: cycleTheme }}
        language={language}
      />

      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Suspense fallback={<div className={styles.pending} aria-hidden="true" />}>
        <View
          minute={debugMinute ?? openNow.minute}
          hours={hours}
          weather={weather}
          pageId={page.id}
          onAddItem={addItem}
          onAddDish={addDish}
          onOpenOrder={() => setOrderOpen(true)}
        />
        </Suspense>
      </main>

      <SiteFooter site={site} content={footer} language={language} />
      {language && !isRtl && (
        <LanguageOffer href={language.href} text={ui.arabicOffer.text} linkLabel={ui.arabicOffer.link} dismissLabel={ui.arabicOffer.dismiss} />
      )}
      <TableOrderToast />
      <OrderFab sheetOpen={orderOpen} sheetId={orderSheetId} onOpen={() => setOrderOpen(true)} />
      <TableOrderSheet
        id={orderSheetId}
        open={orderOpen}
        onClose={closeOrder}
        content={tableOrderCopy}
      />
      <ConciergeSheet
        open={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        intent={conciergeIntent}
        onIntentChange={setConciergeIntent}
        content={concierge}
        reservation={reservation}
        orderTemplate={tableOrderCopy.whatsappMessage}
        lines={lines}
        pageId={page.id}
        timeZone={site.timeZone}
        hoursOpen={hours.open}
        onChangeOrder={() => {
          setConciergeOpen(false)
          setOrderOpen(true)
        }}
      />
    </div>
    </ConciergeContext.Provider>
    </WhatsAppProvider>
  )
}
