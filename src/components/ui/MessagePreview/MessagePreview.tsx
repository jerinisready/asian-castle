import { cx } from '../../../utils/cx'
import styles from './MessagePreview.module.css'

interface MessagePreviewProps {
  label: string
  /** The full message. Shown at once, never typed out, so reduced-motion needs no special case. */
  text: string
}

/** The message as a chat bubble, so the guest reads exactly what WhatsApp will receive. */
export function MessagePreview({ label, text }: MessagePreviewProps) {
  return (
    <figure className={styles.figure}>
      <figcaption className={cx('type-label-sm', styles.label)}>{label}</figcaption>
      <blockquote className={cx('type-body-sm', styles.bubble)}>{text}</blockquote>
    </figure>
  )
}
