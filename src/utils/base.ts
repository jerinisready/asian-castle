/**
 * Where the site is served. The same build runs on the custom domain (at '/') and on GitHub Pages
 * project hosting (under '/asian-castle/'), so the prefix is read from the address, not fixed at build time.
 */
const PROJECT_PREFIX = '/asian-castle/'

export const BASE: string =
  typeof window !== 'undefined' &&
  (window.location.pathname === PROJECT_PREFIX.slice(0, -1) || window.location.pathname.startsWith(PROJECT_PREFIX))
    ? PROJECT_PREFIX
    : '/'
