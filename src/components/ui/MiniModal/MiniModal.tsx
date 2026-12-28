import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react'
import { useBackClose } from '../../../hooks/useBackClose'
import { cx } from '../../../utils/cx'
import { Icon } from '../Icon/Icon'
import styles from './MiniModal.module.css'

interface MiniModalProps {
  open: boolean
  onClose: () => void
  title: string
  closeLabel: string
  children: ReactNode
}

/** Small centred dialog on a native modal <dialog>: focus is trapped, Esc and a click outside close it. */
export function MiniModal({ open, onClose, title, closeLabel, children }: MiniModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useBackClose(open, () => ref.current?.close())

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) ref.current?.close()
  }

  return (
    <dialog ref={ref} className={styles.modal} aria-labelledby={titleId} onClose={onClose} onClick={onBackdrop}>
      <div className={styles.panel}>
        <div className={styles.top}>
          <h2 id={titleId} className={cx('type-headline-sm', styles.title)}>
            {title}
          </h2>
          <button type="button" className={styles.close} aria-label={closeLabel} onClick={() => ref.current?.close()}>
            <Icon name="close" size="xl" tone="accent" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
