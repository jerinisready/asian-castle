import { useState } from 'react'
import { cx } from '../../../utils/cx'
import { Icon } from '../Icon/Icon'
import styles from './LanguageOffer.module.css'

const KEY = 'asian-castle:arabic-offer-dismissed'

interface LanguageOfferProps {
  /** The Arabic version of the page being read. */
  href: string
  /** In Arabic, because it is for Arabic readers. */
  text: string
  linkLabel: string
  /** In English as well, so screen readers on this English page name the button. */
  dismissLabel: string
}

const wantsArabic = (): boolean => {
  try {
    return navigator.languages.some((language) => language.toLowerCase().startsWith('ar')) && !localStorage.getItem(KEY)
  } catch {
    return false
  }
}

/**
 * A quiet offer, shown only on an English page when the browser's language is Arabic. It never switches by itself,
 * and once it is closed it does not come back.
 */
export function LanguageOffer({ href, text, linkLabel, dismissLabel }: LanguageOfferProps) {
  const [visible, setVisible] = useState(wantsArabic)
  if (!visible) return null

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      /* storage unavailable: it will show again next visit, which is harmless */
    }
    setVisible(false)
  }

  return (
    <div className={styles.offer} lang="ar" dir="rtl" role="region" aria-label="العربية" data-print="hide">
      <span className={cx('type-label-md', styles.text)}>{text}</span>
      <a href={href} hrefLang="ar" className={cx('type-label-md', styles.link)}>
        {linkLabel}
      </a>
      <button type="button" className={styles.close} aria-label={dismissLabel} onClick={dismiss}>
        <Icon name="close" size="md" />
      </button>
    </div>
  )
}
