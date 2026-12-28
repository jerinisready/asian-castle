import { useState } from 'react'
import type { DishContent } from '../../../data/types'
import { ui } from '../../../data/ui'
import { cx } from '../../../utils/cx'
import { Icon } from '../Icon/Icon'
import styles from './ContentMark.module.css'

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
  const { icon, label } = ui.content[kind]
  return (
    <button
      type="button"
      className={cx(styles.mark, kind === 'veg' && styles.veg)}
      aria-label={label}
      data-open={open || undefined}
      onClick={() => setOpen(!open)}
      onBlur={() => setOpen(false)}
    >
      <Icon name={icon} size="sm" />
      <span className={cx('type-label-sm', styles.tip)} aria-hidden="true">
        {label}
      </span>
    </button>
  )
}
