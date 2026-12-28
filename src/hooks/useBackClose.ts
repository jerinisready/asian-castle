import { useEffect, useRef } from 'react'

/*
 * The phone's Back button closes the open sheet or dialog instead of leaving the page. One history entry
 * stands for "something is open over the page", however many are open; Back takes the entry away and
 * closes the topmost one.
 */

const open: Array<{ close: () => void }> = []
let timer: number | undefined
/** True while we are stepping back ourselves, after something was closed by hand. */
let leaving = false

/** True while the current history entry is the one added for an open overlay. */
export const onOverlayEntry = () => Boolean(window.history.state?.overlay)

/** Waits a tick, so one overlay replacing another keeps the same entry. */
function sync() {
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    if (leaving) return
    if (open.length && !onOverlayEntry()) {
      // The page stays where it is on Back; the browser must not restore an older scroll position.
      window.history.scrollRestoration = 'manual'
      window.history.pushState({ overlay: true }, '')
    } else if (!open.length && onOverlayEntry()) {
      leaving = true
      window.history.back()
    }
  })
}

if (typeof window !== 'undefined')
  window.addEventListener('popstate', () => {
    if (onOverlayEntry()) return
    window.history.scrollRestoration = 'auto'
    if (leaving) leaving = false
    else open.pop()?.close()
    sync()
  })

/** While `isOpen`, Back calls `close`. */
export function useBackClose(isOpen: boolean, close: () => void) {
  const latest = useRef(close)
  useEffect(() => {
    latest.current = close
  })
  useEffect(() => {
    if (!isOpen) return
    const entry = { close: () => latest.current() }
    open.push(entry)
    sync()
    return () => {
      const index = open.indexOf(entry)
      if (index >= 0) open.splice(index, 1)
      sync()
    }
  }, [isOpen])
}
