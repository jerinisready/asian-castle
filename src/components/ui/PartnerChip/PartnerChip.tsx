import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import type { DeliveryPartner } from '../../../data/types'
import { ui } from '../../../data/ui'
import { Chip } from '../Chip/Chip'

interface PartnerChipProps {
  partner: DeliveryPartner
  tone?: 'container' | 'highest'
}

/** One way to order. WhatsApp is a button, so its number is put together only on the tap. */
export function PartnerChip({ partner, tone }: PartnerChipProps) {
  const whatsapp = useWhatsApp()
  return partner.whatsapp ? (
    <Chip tone={tone} interactive onClick={whatsapp.catalogue}>
      {partner.name}
    </Chip>
  ) : (
    <Chip tone={tone} href={partner.href}>
      {partner.name}
      {partner.general && `: ${ui.partnerGeneralNote}`}
    </Chip>
  )
}
