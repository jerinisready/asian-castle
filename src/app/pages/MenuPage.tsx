import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { MenuRegistry } from '../../components/sections/MenuRegistry/MenuRegistry'
import { PageLinks } from '../../components/sections/PageLinks/PageLinks'
import { menuRegistry } from '../../data/dishes'
import { pageHeads, pageLinks } from '../../data/pageContent'
import { sectionIds } from '../../data/site'
import type { PageContext } from './types'

export function MenuPage({ onAddDish }: PageContext) {
  return (
    <>
      <PageHeader content={pageHeads.menu} />
      <MenuRegistry id={sectionIds.menu} content={menuRegistry} onAddDish={onAddDish} />
      <PageLinks content={pageLinks} omit={['menu']} />
    </>
  )
}
