import { ChefSelections } from '../../components/sections/ChefSelections/ChefSelections'
import { Hero } from '../../components/sections/Hero/Hero'
import { IntegrityCode } from '../../components/sections/IntegrityCode/IntegrityCode'
import { PageLinks } from '../../components/sections/PageLinks/PageLinks'
import { SignaturePot } from '../../components/sections/SignaturePot/SignaturePot'
import { chefSelections } from '../../data/dishes'
import { hero, integrity, signature } from '../../data/home'
import { pageLinks } from '../../data/pageContent'
import { sectionIds, site } from '../../data/site'
import type { PageContext } from './types'

/** Home: the welcome. Section order lives here. */
export function HomePage({ hours, onAddItem, onAddDish }: PageContext) {
  return (
    <>
      <Hero id={sectionIds.arrival} content={hero} whatsappNumber={site.whatsappNumber} hours={hours} />
      <IntegrityCode id={sectionIds.integrity} content={integrity} />
      <SignaturePot id={sectionIds.signature} content={signature} onAddItem={onAddItem} />
      <ChefSelections id={sectionIds.chefSelections} content={chefSelections} onAddDish={onAddDish} />
      <PageLinks content={pageLinks} omit={['story']} />
    </>
  )
}
