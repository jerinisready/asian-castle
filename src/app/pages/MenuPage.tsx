import { PageHeader } from '../../components/layout/PageHeader/PageHeader'
import { MenuRegistry } from '../../components/sections/MenuRegistry/MenuRegistry'
import { menuRegistry } from '../../data/dishes'
import { pageHeads } from '../../data/pageContent'
import { sectionIds } from '../../data/site'
import type { PageContext } from './types'

export function MenuPage({ onAddDish, minute, hours }: PageContext) {
  return (
    <>
      <PageHeader content={pageHeads.menu} compact />
      <MenuRegistry id={sectionIds.menu} content={menuRegistry} onAddDish={onAddDish} minute={minute} hours={hours!} />
    </>
  )
}
