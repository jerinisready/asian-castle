import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Faq } from '../../components/sections/Faq/Faq'
import { faq } from '../../data/faq'
import { pageHeads } from '../../data/pageContent'
import { useConcierge } from '../../features/concierge/ConciergeContext'
import type { PageContext } from './types'

/** Every question in one place, with today's open or closed state on top. */
export function FaqPage({ hours }: PageContext) {
  const concierge = useConcierge()
  return (
    <>
      <PageHeader
        content={{ ...pageHeads.faq, intro: `${hours.open ? 'Open now' : 'Closed now'} · ${hours.timeLabel}. ${pageHeads.faq.intro}` }}
      />
      <Faq id="faq" content={faq} onAsk={() => concierge?.open('ask')} />
    </>
  )
}
