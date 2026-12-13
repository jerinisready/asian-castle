import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { EventsFaq } from '../../components/sections/Events/EventsFaq'
import { EventsOverview } from '../../components/sections/Events/EventsOverview'
import { QuoteBuilder, type DishGroup } from '../../components/sections/Events/QuoteBuilder'
import { Button } from '../../components/ui/Button/Button'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { events } from '../../data/bulk'
import { menuChapters, menuItems } from '../../data/menu'
import { pageHeads } from '../../data/pageContent'
import { sectionIds, site } from '../../data/site'
import { useWhatsApp } from '../../features/whatsapp/WhatsAppContext'
import { ui } from '../../data/ui'

const dishGroups: DishGroup[] = menuChapters.map((chapter) => ({
  label: chapter.label,
  dishes: menuItems.filter((item) => item.chapter === chapter.id).map((item) => ({ id: item.id, name: item.name })),
}))

/** Bulk orders and events: calm introduction, the proforma estimate, and questions. */
export function BulkPage() {
  const whatsapp = useWhatsApp()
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
                  `Salam Asian Castle, I would like to ask about catering for an event.\n\nRef: ${events.quote.proforma.code}`,
                )
              }
            >
              <Icon name="chat" size="md" />
              <span>{ui.askWhatsApp}</span>
            </Button>
          </>
        }
      />
      <EventsOverview content={events} />
      <QuoteBuilder
        id={sectionIds.eventQuote}
        content={events.quote}
        eventTypes={events.kinds.items}
        dishGroups={dishGroups}
        timeZone={site.timeZone}
      />
      <EventsFaq content={events.faq} />
    </>
  )
}
