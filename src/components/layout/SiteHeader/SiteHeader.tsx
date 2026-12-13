import { useCallback, useId, useState } from 'react'
import type { HeaderContent, SiteInfo } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { isNavItemActive } from '../../../utils/nav'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Icon } from '../../ui/Icon/Icon'
import { LanguageLink, type LanguageLinkProps } from '../../ui/LanguageLink/LanguageLink'
import { useConcierge } from '../../../features/concierge/ConciergeContext'
import { MobileNav } from '../MobileNav/MobileNav'
import styles from './SiteHeader.module.css'
import { ui } from '../../../data/ui'

interface SiteHeaderProps {
  site: SiteInfo
  content: HeaderContent
  /** id of the section currently in view; nav items covering it are marked current. */
  activeId: string
  onNavigate?: (id: string) => void
  cartCount: number
  homeHref: string
  /** Opens the table-order sheet. */
  onOpenCart?: () => void
  /** id of the table-order sheet, for aria-controls. */
  cartSheetId?: string
  /** Background music state; the toggle renders only when provided. */
  sound?: { playing: boolean; onToggle: () => void }
  /** Colour theme toggle; renders only when provided. Below 640px it lives in the navigation sheet. */
  theme?: { mode: 'auto' | 'day' | 'dark'; onCycle: () => void }
  /** The same page in the other language. Below 640px it lives in the navigation sheet. */
  language?: LanguageLinkProps
}

/**
 * Fixed glass header: brand, capsule nav (from 1280px), reserve CTA, table-order bag,
 * and a navigation sheet toggle below 1280px.
 */
export function SiteHeader({
  site,
  content,
  activeId,
  onNavigate,
  cartCount,
  homeHref,
  onOpenCart,
  cartSheetId,
  sound,
  theme,
  language,
}: SiteHeaderProps) {
  const [navOpen, setNavOpen] = useState(false)
  const navSheetId = useId()
  const concierge = useConcierge()
  const closeNav = useCallback(() => setNavOpen(false), [])

  const cartLabel =
    cartCount > 0 ? `${content.cartLabel}, ${cartCount} ${cartCount === 1 ? ui.item : ui.items}` : content.cartLabel

  return (
    <header className={styles.header} data-print="hide">
      <div className={styles.bar}>
        <a href={homeHref} className={styles.brand}>
          <img className={styles.logo} src={site.logo.src} alt={site.logo.alt} width={40} height={40} />
          <span className={styles.brandText}>
            <span className={cx('type-headline-sm', styles.brandName)}>{site.name}</span>
            <span className={cx('type-label-sm', styles.brandTagline)}>{site.tagline}</span>
          </span>
        </a>

        <nav aria-label={ui.primary} className={styles.nav}>
          {content.nav.map((item) => {
            const active = isNavItemActive(item, activeId)
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? 'location' : undefined}
                className={cx('type-label-md', styles.navLink, active && styles.navLinkActive)}
                onClick={() => onNavigate?.(item.id)}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className={styles.actions}>
          <ButtonLink href={content.reserve.href} size="sm" className={styles.reserve}>
            <span>{content.reserve.label}</span>
            <Icon name={content.reserve.icon} size="sm" tone="accent" />
          </ButtonLink>
          {language && <LanguageLink {...language} className={styles.languageLink} />}
          {theme && (
            <button
              type="button"
              className={cx(styles.iconButton, styles.themeButton)}
              aria-label={`${content.theme.label}: ${content.theme.modes[theme.mode].label}`}
              onClick={theme.onCycle}
            >
              <Icon name={content.theme.modes[theme.mode].icon} size="xl" tone="accent" />
            </button>
          )}
          {sound && (
            <button
              type="button"
              className={styles.iconButton}
              aria-label={content.sound.label}
              aria-pressed={sound.playing}
              onClick={sound.onToggle}
              data-ambient-toggle=""
            >
              <Icon
                name={sound.playing ? content.sound.playingIcon : content.sound.mutedIcon}
                size="xl"
                tone={sound.playing ? 'accent' : 'muted'}
              />
            </button>
          )}
          <button
            type="button"
            className={styles.cart}
            data-cart-target
            aria-label={cartLabel}
            aria-haspopup="dialog"
            aria-controls={cartSheetId}
            onClick={onOpenCart}
          >
            <Icon name="shopping_bag" size="xl" tone="accent" />
            {cartCount > 0 && (
              // Keyed by the count, so the number settles (a small pop) each time it changes.
              <span key={cartCount} className={cx('type-label-sm', styles.cartCount)}>
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={content.mobileNav.openLabel}
            aria-haspopup="dialog"
            aria-expanded={navOpen}
            aria-controls={navSheetId}
            onClick={() => setNavOpen(true)}
          >
            <Icon name={content.mobileNav.openIcon} size="xl" tone="accent" />
          </button>
        </div>
      </div>

      <MobileNav
        id={navSheetId}
        open={navOpen}
        onClose={closeNav}
        items={[...content.nav, ...content.more]}
        activeSectionId={activeId}
        content={content.mobileNav}
        reserve={content.reserve}
        theme={theme && { ...content.theme, mode: theme.mode, onCycle: theme.onCycle }}
        language={language}
        onWhatsApp={() => {
          closeNav()
          concierge?.open('ask')
        }}
      />
    </header>
  )
}
