import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { pageHeads } from '../../data/pageContent'
import type { PageId } from '../../data/types'
import { whatsappLink, telLink } from '../../utils/links'
import { site } from '../../data/site'

/**
 * Short pages that are built fully in later prompts (bulk orders, visit, privacy).
 * They carry real shell, title and contact actions only; no invented content.
 */
export function NoticePage({ id }: { id: Exclude<PageId, 'home'> }) {
  return (
    <PageHeader
      content={pageHeads[id]}
      actions={
        <>
          <ButtonLink href={whatsappLink(site.whatsappNumber)} variant="whatsapp" size="lg" external>
            <Icon name="chat" size="md" />
            <span>Chat on WhatsApp</span>
          </ButtonLink>
          <ButtonLink href={telLink(site.phone.dial)} size="lg">
            <Icon name="call" size="md" />
            <span>{site.phone.display}</span>
          </ButtonLink>
        </>
      }
    />
  )
}
