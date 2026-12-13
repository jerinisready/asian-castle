import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { reducedMotion } from '../utils/motion'
import { pages } from '../data/pages'
import type { PageDef } from '../data/types'
import { LOCALE, localeOf, withoutLocale } from '../utils/locale'
import { pageHref } from '../utils/links'

export interface Route {
  page: PageDef
  /** Element to scroll to, from the URL's #fragment. */
  anchor?: string
}

const home = pages[0]

const pageAt = (path: string): PageDef | undefined => pages.find((page) => page.path === path)

/** '/asian-castle/menu/' → '/menu'; '/ar/menu/' → '/menu' too (the language is not part of the page). */
function pathOf(pathname: string): string {
  const trimmed = withoutLocale(pathname).replace(/\/+$/, '').replace(/\/index\.html$/, '')
  return trimmed === '' ? '/' : `/${trimmed}`
}

/**
 * Reads the address. Old links keep working: `#/menu` (the earlier hash routes) and a bare `#reservations`
 * (a section of another page) are turned into the real address with replaceState.
 */
function parse(): Route {
  const { pathname, hash } = window.location
  let page = pageAt(pathOf(pathname)) ?? home
  const fragment = hash.replace(/^#/, '')

  if (fragment.startsWith('/')) {
    const legacy = pageAt(fragment.replace(/\/+$/, '') || '/')
    if (legacy) {
      window.history.replaceState(null, '', pageHref(legacy.path))
      return { page: legacy }
    }
  }
  if (fragment && !page.sections.includes(fragment)) {
    const owner = pages.find((candidate) => candidate.sections.includes(fragment))
    if (owner && owner !== page && pathOf(pathname) === '/') {
      window.history.replaceState(null, '', pageHref(owner.path) + hash)
      page = owner
    }
  }
  return { page, anchor: fragment || undefined }
}

/** A click on a link to another page of this site: true when the router should take it. */
function isPageLink(event: MouseEvent): URL | null {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return null
  const url = new URL(anchor.href, window.location.href)
  // A link into the other language (the language switch) is a full page load, never a swap.
  if (url.origin !== window.location.origin || localeOf(url.pathname) !== LOCALE || !pageAt(pathOf(url.pathname))) return null
  // Same page with only a #fragment: the browser scrolls and fires hashchange by itself.
  if (url.pathname === window.location.pathname && url.hash) return null
  return url
}

/**
 * The current page, from the URL path. Links between pages are real addresses (/menu/) that
 * work when opened directly; clicking one swaps the page without reloading, so the shell stays mounted.
 */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse())

  useEffect(() => {
    const update = () => setRoute(parse())
    const onClick = (event: MouseEvent) => {
      const url = isPageLink(event)
      if (!url) return
      event.preventDefault()
      const go = () => {
        window.history.pushState(null, '', url.pathname + url.search + url.hash)
        update()
      }
      // The next page opens through the arch where the browser supports View Transitions; elsewhere it just changes.
      if (document.startViewTransition && !reducedMotion()) {
        const transition = document.startViewTransition(() => flushSync(go))
        // A quick second click skips the first transition; that is expected, not an error.
        transition.ready.catch(() => {})
        transition.finished.catch(() => {})
      } else go()
    }
    window.addEventListener('popstate', update)
    window.addEventListener('hashchange', update)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener('hashchange', update)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return route
}
