import { useEffect, useState } from 'react'
import { reducedMotion } from '../../../utils/motion'
import styles from './SectionRail.module.css'
import { ui } from '../../../data/ui'

interface SectionRailProps {
  /** Section ids in page order. Each tick is named after the section's own heading. */
  ids: string[]
}

/** One tick per section on the gold thread (wide screens): shows where you are and jumps to any section. */
export function SectionRail({ ids }: SectionRailProps) {
  const [current, setCurrent] = useState(ids[0])
  const [names, setNames] = useState<Record<string, string>>({})

  useEffect(() => {
    const next: Record<string, string> = {}
    for (const id of ids) {
      const section = document.getElementById(id)
      const heading = document.getElementById(section?.getAttribute('aria-labelledby') ?? '')
      next[id] = heading?.textContent?.replace(/\.(?=\S)/g, '. ').replace(/\s+/g, ' ').trim() || id
    }
    // Names come from headings that exist only after the page has rendered.
    const frame = requestAnimationFrame(() => setNames(next))
    // The section crossing the middle of the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [ids])

  return (
    <nav className={styles.rail} aria-label={ui.sections} data-print="hide">
      <ul className={styles.list}>
        {ids.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={styles.tick}
              aria-label={names[id] ?? id}
              aria-current={current === id ? 'location' : undefined}
              onClick={(event) => {
                event.preventDefault()
                document
                  .getElementById(id)
                  ?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
              }}
            >
              <span className={styles.name} aria-hidden="true">
                {names[id]}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
