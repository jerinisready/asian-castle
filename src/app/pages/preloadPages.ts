import { loaders } from './loaders'

/** Fetches the other pages when the browser is idle (not on Save-Data connections). */
export function preloadPages(): void {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  if (saveData) return
  const run = () => Object.values(loaders).forEach((load) => void load())
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(run, { timeout: 4000 })
  else globalThis.setTimeout(run, 2000)
}
