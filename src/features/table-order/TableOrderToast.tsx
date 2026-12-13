import { Toast } from '../../components/ui/Toast/Toast'
import { tableOrderCopy } from '../../data/home'
import { reducedMotion } from '../../utils/motion'
import { useTableOrder } from './useTableOrder'

/** Tells the guest what changed in the table order, and offers Undo after a removal. */
export function TableOrderToast() {
  const { notice, noticeVisible, itemCount } = useTableOrder()
  // Additions are shown by the floating button's preview, so the toast stays unseen (screen readers still hear it).
  const quiet = notice?.kind === 'added' && itemCount > 0 && !reducedMotion()
  const icon = notice?.kind === 'removed' ? 'delete' : notice?.kind === 'max' ? 'lock' : 'check_circle'

  return (
    <Toast
      visible={noticeVisible && !quiet}
      title={notice?.title ?? tableOrderCopy.fallbackTitle}
      message={notice?.message ?? tableOrderCopy.toastMessage}
      icon={icon}
      action={notice?.undo ? { label: tableOrderCopy.undoLabel, onClick: notice.undo } : undefined}
    />
  )
}
