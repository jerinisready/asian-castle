import { useState } from 'react'
import type { DishContent } from '../../../data/types'
import { ui } from '../../../data/ui'
import { cx } from '../../../utils/cx'
import styles from './ContentMark.module.css'

const SHAPES: Record<DishContent, string> = {
  veg: 'M5 19C4 10 10 4 20 4c0 10-6 16-15 15ZM5 19l9-9',
  egg: 'M12 3c-3.6 0-6.5 6-6.5 10.5a6.5 6.5 0 0 0 13 0C18.5 9 15.6 3 12 3Z',
  milk: 'M6 4h12l-1.6 16H7.6ZM6.8 10.5c1.8-1.5 3.4 1.2 5.2 0s3.400-1.200 5.200 0',
  chicken: 'M10.500 13.500C8.500 11.500 8.500 8 11 5.500s6-3 8-1 1.500 5.500-1 8-5.500 3-7.500 1ZM10.500 13.500 7.200 16.800M7.200 16.800a1.800 1.800 0 1 0-2.600 1.400 1.800 1.800 0 1 0 1.400-2.600c.5-.2 1 .2 1.2 1.200Z',
  meat: 'M4 12.500C4 8 8.500 5 13.500 5S20 7.500 20 10.500s-2 4-4 5.500-3.500 3.500-6.500 3.500S4 17 4 12.500ZM15.500 10a2.200 2.200 0 1 1-4.4 0 2.200 2.200 0 0 1 4.4 0Z',
  fish: 'M3 12c2.500-4 5.500-6 8.500-6s5.500 2.500 6.500 4l3-3v10l-3-3c-1 1.500-3.500 4-6.500 4S5.500 16 3 12ZM7.500 11v.100',
  mushroom: 'M3 12c0-5 4-8 9-8s9 3 9 8ZM9.500 12v6a2.500 2.500 0 0 0 5 0v-6',
}

/** What a dish is mainly made of: one small icon each, with its name on hover, focus or tap. */
export function ContentMarks({ content, className }: { content: DishContent[]; className?: string }) {
  return (
    <span className={cx(styles.marks, className)}>
      {content.map((kind) => (
        <Mark key={kind} kind={kind} />
      ))}
    </span>
  )
}

function Mark({ kind }: { kind: DishContent }) {
  // A tap does not focus a button on every phone, so a tap opens the name itself.
  const [open, setOpen] = useState(false)
  const label = ui.content[kind]
  return (
    <button
      type="button"
      className={cx(styles.mark, kind === 'veg' && styles.veg)}
      aria-label={label}
      data-open={open || undefined}
      onClick={() => setOpen(!open)}
      onBlur={() => setOpen(false)}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d={SHAPES[kind]} />
      </svg>
      <span className={cx('type-label-sm', styles.tip)} aria-hidden="true">
        {label}
      </span>
    </button>
  )
}
