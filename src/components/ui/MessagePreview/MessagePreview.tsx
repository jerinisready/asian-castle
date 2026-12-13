import { useEffect, useState } from 'react'
import { cx } from '../../../utils/cx'
import { duration, reducedMotion } from '../../../utils/motion'
import styles from './MessagePreview.module.css'

interface MessagePreviewProps {
  label: string
  text: string
  /**
   * Types the message out once, as if being written. Only for a message that has just been prepared
   * (give the component a new `key` for each new message). With reduced motion the whole text shows at once.
   */
  typed?: boolean
}

/** The message as a chat bubble, so the guest reads exactly what WhatsApp will receive. */
export function MessagePreview({ label, text, typed = false }: MessagePreviewProps) {
  const animate = typed && !reducedMotion()
  const [count, setCount] = useState(animate ? 0 : text.length)

  useEffect(() => {
    if (!animate) return
    // About a second for any message, so a long one is not slow.
    const total = Math.min(duration('slower') * 2, text.length * 20)
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const next = Math.min(text.length, Math.ceil(((now - start) / total) * text.length))
      setCount(next)
      if (next < text.length) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [animate, text])

  return (
    <figure className={styles.figure}>
      <figcaption className={cx('type-label-sm', styles.label)}>{label}</figcaption>
      {typed ? (
        <blockquote className={cx('type-body-sm', styles.bubble, styles.typed)}>
          {/* Screen readers get the whole message at once; the sizer keeps the bubble its final height. */}
          <span className="sr-only">{text}</span>
          <span className={styles.sizer} aria-hidden="true">
            {text}
          </span>
          <span className={styles.writing} aria-hidden="true">
            {text.slice(0, count)}
          </span>
        </blockquote>
      ) : (
        <blockquote className={cx('type-body-sm', styles.bubble)}>{text}</blockquote>
      )}
    </figure>
  )
}
