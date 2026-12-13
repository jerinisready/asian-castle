/** A copy of T where every object may be partly given, and arrays are matched by position. */
export type Patch<T> = T extends readonly (infer U)[]
  ? Array<Patch<U> | undefined>
  : T extends object
    ? { [K in keyof T]?: Patch<T[K]> }
    : T

/**
 * Writes a translation over the English content in place, so every component that already reads the English
 * content shows Arabic without knowing about languages. Keys the patch does not mention keep their English value.
 * Only the Arabic start-up code calls this, once, before the first render.
 */
export function applyPatch<T extends object>(target: T, patch: Patch<T>): void {
  const into = target as Record<string, unknown>
  for (const [key, value] of Object.entries(patch as Record<string, unknown>)) {
    if (value === undefined) continue
    const current = into[key]
    if (Array.isArray(value) && Array.isArray(current)) {
      value.forEach((entry, index) => {
        if (entry === undefined) return
        if (entry !== null && typeof entry === 'object' && !Array.isArray(entry) && typeof current[index] === 'object' && current[index] !== null) {
          applyPatch(current[index] as object, entry as object)
        } else if (Array.isArray(entry) && Array.isArray(current[index])) {
          applyPatch(current[index] as unknown as object, entry as unknown as object)
        } else {
          current[index] = entry
        }
      })
    } else if (value !== null && typeof value === 'object' && !Array.isArray(value) && typeof current === 'object' && current !== null) {
      applyPatch(current as object, value as object)
    } else {
      into[key] = value
    }
  }
}
