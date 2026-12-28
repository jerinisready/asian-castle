import { useEffect, useRef, useState } from 'react'
import { phoneDigits, phoneDisplay } from '../../../data/phone'
import type { IconName } from '../../../design-system/iconNames'
import { buttonClassName, type ButtonVariant } from '../Button/buttonClassName'
import { cx } from '../../../utils/cx'
import { Icon } from '../Icon/Icon'
import styles from './PhoneReveal.module.css'

interface PhoneRevealProps {
  /** "Call" or "Show number". */
  label: string
  icon?: IconName
  /** Looks like a button of this kind; without it, like the text links around it. */
  variant?: ButtonVariant
  className?: string
}

/** The number stays out of the page until it is asked for; the tap turns this button into the call link. */
export function PhoneReveal({ label, icon = 'call', variant, className }: PhoneRevealProps) {
  const [shown, setShown] = useState(false)
  const link = useRef<HTMLAnchorElement>(null)
  const classes = variant ? buttonClassName({ variant, className }) : cx(styles.text, className)

  // Focus moves to the number, so a keyboard or screen-reader user hears it and can press Enter to call.
  useEffect(() => {
    if (shown) link.current?.focus()
  }, [shown])

  return shown ? (
    <a ref={link} href={`tel:+${phoneDigits()}`} className={classes}>
      <Icon name={icon} size="sm" />
      <span>{phoneDisplay()}</span>
    </a>
  ) : (
    <button type="button" className={classes} onClick={() => setShown(true)}>
      <Icon name={icon} size="sm" />
      <span>{label}</span>
    </button>
  )
}
