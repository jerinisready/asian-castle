/*
 * Unverified claims. Anything in src/data that the client has not confirmed carries `verified: false`.
 * - Production build: it does not render.
 * - Development: it renders with a small dashed "unconfirmed" mark so everyone can see what is pending.
 * The owner flips the flag to `true` (or deletes it) once the fact is confirmed. Items without the field are shown.
 */
export interface Claim {
  verified?: boolean
}

/** True when the item should render in this build. */
export const isShown = (item?: Claim): boolean => item?.verified !== false || import.meta.env.DEV

/** Keeps only the items that render in this build. */
export const shown = <T extends Claim>(items: readonly T[]): T[] => items.filter(isShown)

/** Spread onto an element: marks it in development when its claim is still unconfirmed. */
export const claimMark = (item?: Claim): { 'data-unverified'?: '' } =>
  import.meta.env.DEV && item?.verified === false ? { 'data-unverified': '' } : {}
