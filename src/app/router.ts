import { useEffect, useState } from 'react'
import { pages } from '../data/pages'
import type { PageDef } from '../data/types'

export interface Route {
  page: PageDef
  /** Element to scroll to, from a bare `#id` link. */
  anchor?: string
}

const home = pages[0]

function parse(hash: string, current: PageDef): Route {
  const value = hash.replace(/^#/, '')
  if (value === '' || value === '/') return { page: home }
  if (value.startsWith('/')) return { page: pages.find((page) => page.path === value) ?? home }
  // A bare #id is an anchor: open the page that holds it, or stay where we are (e.g. the skip link).
  const owner = pages.find((page) => page.sections.includes(value))
  return { page: owner ?? current, anchor: value }
}

/** The current page, from the URL hash. Back and forward work because every page is a hash. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash, home))

  useEffect(() => {
    const onChange = () => setRoute((previous) => parse(window.location.hash, previous.page))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
