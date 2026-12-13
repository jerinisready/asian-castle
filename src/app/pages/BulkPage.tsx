import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { EventsFaq } from '../../components/sections/Events/EventsFaq'
import { EventsOverview } from '../../components/sections/Events/EventsOverview'
import { QuoteBuilder, type DishGroup } from '../../components/sections/Events/QuoteBuilder'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { events } from '../../data/bulk'
import { menuChapters, menuItems } from '../../data/menu'
import { pageHeads } from '../../data/pageContent'
import { sectionIds, site } from '../../data/site'
import { whatsappLink } from '../../utils/links'

const dishGroups: DishGroup[] = menuChapters.map((chapter) => ({
  label: chapter.label,
  dishes: menuItems.filter((item) => item.chapter === chapter.id).map((item) => ({ id: item.id, name: item.name })),
}))

/** Bulk orders and events: calm introduction, the proforma estimate, and questions. */
export function BulkPage() {
  return (
    <>
      <PageHeader
        content={pageHeads.bulk}
        actions={
          <>
            <ButtonLink href={`#${sectionIds.eventQuote}`} size="lg">
              <Icon name="send" size="md" tone="accent" />
              <span>Build an estimate</span>
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(site.whatsappNumber, `Salam Asian Castle, I would like to ask about catering for an event.\n\nRef: ${events.quote.proforma.code}`)}
              variant="whatsapp"
              size="lg"
              external
            >
              <Icon name="chat" size="md" />
              <span>Ask on WhatsApp</span>
            </ButtonLink>
          </>
        }
      />
      <EventsOverview content={events} />
      <QuoteBuilder
        id={sectionIds.eventQuote}
        content={events.quote}
        eventTypes={events.kinds.items}
        dishGroups={dishGroups}
        whatsappNumber={site.whatsappNumber}
        timeZone={site.timeZone}
      />
      <EventsFaq content={events.faq} />
    </>
  )
}
