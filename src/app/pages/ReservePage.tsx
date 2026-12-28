import { ArchPhoto } from '../../components/sections/PhotoStrip/ArchPhoto'
import { Icon } from '../../components/ui/Icon/Icon'
import { cx } from '../../utils/cx'
import styles from './ReservePage.module.css'
import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { Reservation } from '../../components/sections/Reservation/Reservation'
import { reservation } from '../../data/home'
import type { PageContext } from './types'
import { pageHeads } from '../../data/pageContent'
import { concierge } from '../../data/concierge'
import { sectionIds, site } from '../../data/site'

export function ReservePage({ hours }: PageContext) {
  return (
    <>
      <PageHeader
        content={pageHeads.reserve}
        aside={<ArchPhoto dishId="chicken-paal-kaanthari" caption={`${hours.open ? 'Open now' : 'Closed now'} · ${hours.timeLabel}`} />}
      />
      <Reservation
        id={sectionIds.reservations}
        formId={sectionIds.reservationForm}
        content={reservation}
        concierge={concierge}
        open={hours.open}
      />
      <p className={cx('type-body-sm', styles.follow)}>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
          <Icon name="photo_camera" size="md" />
          <span>Follow {site.instagram.handle} on Instagram</span>
        </a>
      </p>
    </>
  )
}
