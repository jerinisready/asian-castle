import { useEffect, useState } from 'react'
import { PhotoStrip } from '../../components/sections/PhotoStrip/PhotoStrip'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { quoteDraft } from '../../components/sections/Events/quoteDraft'
import { EventsFaq } from '../../components/sections/Events/EventsFaq'
import { EventsOverview } from '../../components/sections/Events/EventsOverview'
import { QuoteBuilder, type DishGroup } from '../../components/sections/Events/QuoteBuilder'
import { Button } from '../../components/ui/Button/Button'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { events } from '../../data/bulk'
import { dish } from '../../data/dishes'
import { menuChapters, menuItems } from '../../data/menu'
import { pageHeads } from '../../data/pageContent'
import { sectionIds, site } from '../../data/site'
import { useWhatsApp } from '../../features/whatsapp/WhatsAppContext'
import { ui } from '../../data/ui'

const toChoice = (item: (typeof menuItems)[number]) => ({ id: item.id, name: item.name, image: dish(item.id).image?.src })
const leads = events.quote.leadGroups.map((group) => ({
  label: group.label,
  dishes: menuItems.filter((item) => group.match.test(`${item.name} ${item.category}`)).map(toChoice),
}))
const led = new Set(leads.flatMap((group) => group.dishes.map((choice) => choice.id)))
const dishGroups: DishGroup[] = [
  ...leads,
  ...menuChapters
    .map((chapter) => ({
      label: chapter.label,
      dishes: menuItems.filter((item) => item.chapter === chapter.id && !led.has(item.id)).map(toChoice),
    }))
    .filter((group) => group.dishes.length),
]

/** Bulk orders and events: calm introduction, the proforma estimate, and questions. */
export function BulkPage() {
  const whatsapp = useWhatsApp()
  const [occasion, setOccasion] = useState(quoteDraft.occasion)
  useEffect(() => {
    quoteDraft.occasion = occasion
  }, [occasion])
  /** An occasion card starts the estimate with that occasion filled in. */
  const choose = (kind: string) => {
    setOccasion(kind)
    document.getElementById(sectionIds.eventQuote)?.scrollIntoView()
  }
  return (
    <>
      <PageHeader
        content={pageHeads.bulk}
        actions={
          <>
            <ButtonLink href={`#${sectionIds.eventQuote}`} size="lg">
              <Icon name="send" size="md" tone="accent" />
              <span>{ui.buildEstimate}</span>
            </ButtonLink>
            <Button
              variant="whatsapp"
              size="lg"
              onClick={() =>
                whatsapp.send(
                  `Hello Asian Castle, I would like to ask about catering for an event.\n\nRef: ${events.quote.proforma.code}`,
                )
              }
            >
              <Icon name="chat" size="md" />
              <span>{ui.askWhatsApp}</span>
            </Button>
          </>
        }
      >
        <PhotoStrip
          label="Dishes from our kitchen"
          dishIds={['dum-biriyani-chicken', 'chemeen-manga-curry', 'thenga-pori-chicken', 'kizhi-biriyani-chicken']}
        />
      </PageHeader>
      <EventsOverview content={events} occasion={occasion} onChoose={choose} />
      <QuoteBuilder
        id={sectionIds.eventQuote}
        content={events.quote}
        eventTypes={events.kinds.items}
        occasion={occasion}
        onOccasion={setOccasion}
        dishGroups={dishGroups}
        timeZone={site.timeZone}
      />
      <EventsFaq content={events.faq} />
    </>
  )
}
