import { mediaQueries } from '../../../design-system/tokens'
import type { HeaderContent, LinkAction, NavItem } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { isNavItemActive } from '../../../utils/nav'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { LanguageLink, type LanguageLinkProps } from '../../ui/LanguageLink/LanguageLink'
import { Sheet } from '../../ui/Sheet/Sheet'
import styles from './MobileNav.module.css'
import { ui } from '../../../data/ui'

interface MobileNavProps {
  /** Referenced by the toggle's aria-controls. */
  id: string
  open: boolean
  onClose: () => void
  items: NavItem[]
  /** Section currently under the reading line. */
  activeSectionId: string
  content: HeaderContent['mobileNav']
  reserve: LinkAction
  /** Opens the WhatsApp concierge. */
  onWhatsApp: () => void
  /** Theme toggle for screens where the header has no room for it. */
  theme?: { label: string; modes: HeaderContent['theme']['modes']; mode: 'auto' | 'day' | 'dark'; onCycle: () => void }
  /** The language switch, for screens where the header has no room for it. */
  language?: LanguageLinkProps
}

/** Navigation sheet for screens below 1280px (where the capsule nav is hidden). */
export function MobileNav({
  id,
  open,
  onClose,
  items,
  activeSectionId,
  content,
  reserve,
  onWhatsApp,
  theme,
  language,
}: MobileNavProps) {
  return (
    <Sheet
      id={id}
      open={open}
      onClose={onClose}
      title={content.title}
      closeLabel={content.closeLabel}
      closeIcon={content.closeIcon}
      closeWhen={mediaQueries.xl}
      footer={
        <>
          <ButtonLink href={reserve.href} size="lg" className={styles.action}>
            <Icon name={reserve.icon} size="md" tone="accent" />
            <span>{reserve.label}</span>
          </ButtonLink>
          {language && <LanguageLink {...language} className={styles.languageRow} />}
          {theme && (
            <button type="button" className={cx('type-label-md', styles.themeRow)} onClick={theme.onCycle}>
              <Icon name={theme.modes[theme.mode].icon} size="md" tone="accent" />
              <span>{theme.modes[theme.mode].label}</span>
            </button>
          )}
          <Button variant="whatsapp" size="lg" className={styles.action} onClick={onWhatsApp}>
            <Icon name={content.whatsapp.icon} size="md" />
            <span>{content.whatsapp.label}</span>
          </Button>
        </>
      }
    >
      <nav aria-label={ui.primary}>
        <ul className={styles.list}>
          {items.map((item) => {
            const active = isNavItemActive(item, activeSectionId)
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  className={cx('type-headline-md', styles.link, active && styles.linkActive)}
                >
                  <span className={styles.marker} aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </Sheet>
  )
}
