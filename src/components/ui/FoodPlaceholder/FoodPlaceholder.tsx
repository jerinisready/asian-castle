import { cx } from '../../../utils/cx'
import styles from './FoodPlaceholder.module.css'

interface FoodPlaceholderProps {
  className?: string
}

/** Stand-in for a dish without a photo: a lidded pot with steam, drawn in the surrounding text colour. Decorative. */
export function FoodPlaceholder({ className }: FoodPlaceholderProps) {
  return (
    <svg
      className={cx(styles.pot, className)}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Steam */}
      <path d="M24 17c-3-3 3-5 0-9" />
      <path d="M32 17c-3-3 3-5 0-9" />
      <path d="M40 17c-3-3 3-5 0-9" />
      {/* Lid and knob */}
      <path d="M17 29c1-7 7-12 15-12s14 5 15 12" />
      <path d="M30 17h4" />
      {/* Rim, body and handles */}
      <path d="M13 29h38" />
      <path d="M17 29c0 14 5 22 15 22s15-8 15-22" />
      <path d="M17 33c-5 0-7 2-7 4s2 4 6 4" />
      <path d="M47 33c5 0 7 2 7 4s-2 4-6 4" />
      {/* Feet */}
      <path d="M25 51l-1 4M39 51l1 4" />
    </svg>
  )
}
