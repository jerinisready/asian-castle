import { useState } from 'react'
import type { FooterContent, SiteInfo } from '../../../data/types'
import { claimMark, isShown, shown } from '../../../utils/claims'
import { cx } from '../../../utils/cx'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { telLink } from '../../../utils/links'
import { Chip } from '../../ui/Chip/Chip'
import { Icon } from '../../ui/Icon/Icon'
import type { LanguageLinkProps } from '../../ui/LanguageLink/LanguageLink'
import { MiniModal } from '../../ui/MiniModal/MiniModal'
import styles from './SiteFooter.module.css'
import { ui } from '../../../data/ui'

interface SiteFooterProps {
  site: SiteInfo
  content: FooterContent
  language?: LanguageLinkProps
}

export function SiteFooter({ site, content, language }: SiteFooterProps) {
  const whatsapp = useWhatsApp()
  const [creditsOpen, setCreditsOpen] = useState(false)
  const emailClaim = { verified: site.privateDiningEmailVerified }
  const pageLinks = content.pageLinks.filter((link): link is { label: string; href: string } => Boolean(link.href))
  const legalLinks = content.legalLinks.filter((link): link is { label: string; href: string } => Boolean(link.href))

  return (
    <footer className={styles.footer} data-print="hide">
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.column}>
            <p className={styles.brandRow}>
              <Icon name={content.about.icon} size="3xl" tone="accent" />
              <span className={cx('type-headline-sm', styles.brandName)}>{site.name}</span>
            </p>
            <p className={cx('type-body-sm', styles.about)}>{content.about.description}</p>
            <p className={styles.aboutEyebrow}>
              <span className={cx('type-label-eyebrow', styles.accent)}>{content.about.eyebrow}</span>
            </p>
          </div>

          <div className={styles.column}>
            <h2 className={cx('type-label-eyebrow', styles.accent)}>{content.hours.heading}</h2>
            <address className={cx('type-body-sm', styles.address)}>
              {site.addressLines[0]}
              <br />
              {site.addressLines[1]}
            </address>
            <dl className={styles.hours}>
              {site.hoursTable.map((row) => (
                <div key={row.label} className={styles.hoursRow}>
                  <dt className="type-body-sm">{row.label}</dt>
                  <dd className="type-body-sm">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.lateNote}>
              <Icon name={content.hours.icon} size="sm" />
              <span className="type-label-sm">{site.lateHoursNote}</span>
            </p>
          </div>

          <div className={styles.column}>
            <h2 className={cx('type-label-eyebrow', styles.accent)}>{content.contact.heading}</h2>
            <a className={cx('type-body-sm', styles.contactLink)} href={telLink(site.phone.dial)}>
              <Icon name={content.contact.phoneIcon} size="sm" tone="accent" />
              <span>{site.phone.display}</span>
            </a>
            <button type="button" className={cx('type-body-sm', styles.contactLink)} onClick={() => whatsapp.send()}>
              <Icon name={content.contact.whatsappIcon} size="sm" tone="accent" />
              <span>{content.contact.whatsappLabel}</span>
            </button>
            {isShown(emailClaim) && (
              <a
                className={cx('type-label-sm', styles.contactLink, styles.email)}
                href={`mailto:${site.privateDiningEmail}`}
                {...claimMark(emailClaim)}
              >
                {content.contact.emailLabel} {site.privateDiningEmail}
              </a>
            )}
          </div>

          <div className={styles.column}>
            <h2 className={cx('type-label-eyebrow', styles.accent)}>{content.partners.heading}</h2>
            <p className={cx('type-body-sm', styles.about)}>{content.partners.description}</p>
            <div className={styles.partnerList}>
              {site.deliveryPartners.map((partner) => (
                <Chip key={partner.name} href={partner.href}>
                  {partner.name}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={cx('type-body-sm', styles.copyright)}>{content.copyright}</span>
          {pageLinks.length > 0 && (
            <nav aria-label={ui.pages} className={cx('type-label-sm', styles.legal)}>
              {pageLinks.map((link) => (
                <a key={link.label} href={link.href} className={styles.legalLink}>
                  {link.label}
                </a>
              ))}
            </nav>
          )}
          {language && (
            <a href={language.href} hrefLang={language.lang} lang={language.lang} className={cx('type-label-sm', styles.legalLink)}>
              {language.label}
            </a>
          )}
          <button type="button" className={cx('type-label-sm', styles.legalLink)} onClick={() => setCreditsOpen(true)}>
            {content.credits.label}
          </button>
          {content.weatherCredit && (
            <a
              className={cx('type-label-sm', styles.legalLink)}
              href={content.weatherCredit.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.weatherCredit.label}
            </a>
          )}
          {legalLinks.length > 0 && (
            <nav aria-label={ui.legal} className={cx('type-label-sm', styles.legal)}>
              {legalLinks.map((link) => (
                <a key={link.label} href={link.href} className={styles.legalLink}>
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
      <MiniModal
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
        title={content.credits.title}
        closeLabel="Close credits"
      >
        <ul className={styles.credits}>
          {shown(content.credits.items).map((item) => (
            <li key={item.label} className="type-body-sm" {...claimMark(item)}>
              <strong>{item.label}: </strong>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.legalLink}>
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
        <p className={cx('type-body-sm', styles.copyright)}>{content.copyright}</p>
      </MiniModal>
    </footer>
  )
}
