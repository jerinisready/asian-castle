import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import styles from './Section.module.css'
import { useSnap } from './SnapContext'

export type SectionTone = 'surface' | 'low' | 'lowest'
export type SectionSpacing = 'xl' | '2xl'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone
  spacing?: SectionSpacing
  /** Hairline dividers between sections. */
  borders?: 'top' | 'both'
  /** Opt out of filling the screen inside a snapping page (for a section that cannot fit one screen). */
  snap?: boolean
  children: ReactNode
}

/** Full-bleed page band: background tone, vertical rhythm and side gutters. */
export function Section({ tone = 'surface', spacing = '2xl', borders, snap, className, children, ...rest }: SectionProps) {
  const snapping = useSnap() && snap !== false
  return (
    <section
      className={cx(
        styles.section,
        styles[tone],
        styles[`spacing-${spacing}`],
        borders && styles[`borders-${borders}`],
        snapping && styles.snap,
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  )
}
