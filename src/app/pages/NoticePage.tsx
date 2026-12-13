import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Button } from '../../components/ui/Button/Button'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { pageHeads } from '../../data/pageContent'
import type { PageId } from '../../data/types'
import { telLink } from '../../utils/links'
import { useConcierge } from '../../features/concierge/ConciergeContext'
import { site } from '../../data/site'

/**
 * Short pages that are built fully in later prompts (bulk orders, visit, privacy).
 * They carry real shell, title and contact actions only; no invented content.
 */
export function NoticePage({ id }: { id: Exclude<PageId, 'home'> }) {
  const concierge = useConcierge()
  return (
    <PageHeader
      content={pageHeads[id]}
      actions={
        <>
          <Button variant="whatsapp" size="lg" onClick={() => concierge?.open('ask')}>
            <Icon name="chat" size="md" />
            <span>Chat on WhatsApp</span>
          </Button>
          <ButtonLink href={telLink(site.phone.dial)} size="lg">
            <Icon name="call" size="md" />
            <span>{site.phone.display}</span>
          </ButtonLink>
        </>
      }
    />
  )
}
