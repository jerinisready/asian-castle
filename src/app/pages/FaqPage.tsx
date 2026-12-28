import { useState } from 'react'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Faq } from '../../components/sections/Faq/Faq'
import { FaqSearch } from '../../components/sections/Faq/FaqSearch'
import { faq } from '../../data/faq'
import { pageHeads } from '../../data/pageContent'
import { useConcierge } from '../../features/concierge/ConciergeContext'
import type { PageContext } from './types'

/** Every question in one place: search first, with today's open or closed state on top. */
export function FaqPage({ hours }: PageContext) {
  const concierge = useConcierge()
  const [query, setQuery] = useState('')
  return (
    <>
      <PageHeader
        content={{ ...pageHeads.faq, intro: `${hours.open ? 'Open now' : 'Closed now'} · ${hours.timeLabel}. ${pageHeads.faq.intro}` }}
      >
        <FaqSearch content={faq} query={query} onQuery={setQuery} />
      </PageHeader>
      <Faq id="faq" content={faq} query={query} onAsk={() => concierge?.open('ask')} />
    </>
  )
}
