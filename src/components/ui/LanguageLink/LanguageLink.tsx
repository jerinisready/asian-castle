import { cx } from '../../../utils/cx'
import { Icon } from '../Icon/Icon'
import styles from './LanguageLink.module.css'

export interface LanguageLinkProps {
  /** The same page in the other language. A normal link: it loads that address. */
  href: string
  /** The language's own name, in its own script ("English", "العربية"). */
  label: string
  /** Language code of the label, so screen readers say it correctly. */
  lang: string
  title: string
  className?: string
}

/** The language switch: a plain link to the same page in the other language. */
export function LanguageLink({ href, label, lang, title, className }: LanguageLinkProps) {
  return (
    <a href={href} hrefLang={lang} lang={lang} title={title} className={cx('type-label-md', styles.link, className)}>
      <Icon name="language" size="md" tone="accent" />
      <span>{label}</span>
    </a>
  )
}
