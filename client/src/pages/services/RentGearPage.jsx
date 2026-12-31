import SEO from '../../components/SEO.jsx'
import SchemaOrg from '../../components/SchemaOrg.jsx'
import { useI18n } from '../../app/providers/i18nContext.js'
import { localizePath } from '../../lib/routes.js'

import ClassesHero from '../../sections/ClassesPage/ClassesHero.jsx'
import ClassesIntro from '../../sections/ClassesPage/ClassesIntro.jsx'
import ClassesPricing from '../../sections/ClassesPage/ClassesPricing.jsx'
import ClassesBenefits from '../../sections/ClassesPage/ClassesBenefits.jsx'
import ClassesSteps from '../../sections/ClassesPage/ClassesSteps.jsx'
import ClassesGallery from '../../sections/ClassesPage/ClassesGallery.jsx'
import EquipmentKite from '../../sections/ClassesPage/equipment/EquipmentKite.jsx'
import EquipmentWing from '../../sections/ClassesPage/equipment/EquipmentWing.jsx'
import TrustBadges from '../../sections/common/TrustBadges.jsx'
import { RENT_GEAR_CONFIG } from '../../sections/ClassesPage/classesData.js'

function RentGearPage() {
  const { currentLang } = useI18n()

  return (
    <>
      <SEO
        titleKey="seo.rentGearTitle"
        descKey="seo.rentGearDesc"
        titleFallback="Kitesurf & Wingfoil Gear Rental in Máncora | Mancora Kite Club"
        descFallback="Rent premium kitesurfing and wingfoiling equipment in Máncora, Peru. Top international brands, well-maintained kites, boards, foils, and safety gear."
        canonicalPath={localizePath('/services/rent-gear', currentLang)}
        hreflang={{
          en: '/services/rent-gear',
          es: '/esp/services/rent-gear',
          fr: '/fr/services/rent-gear',
          default: '/services/rent-gear',
        }}
      />
      <SchemaOrg type="Course" serviceKey="rentGear" />

      <ClassesHero config={RENT_GEAR_CONFIG} />
      <TrustBadges variant="marquee" showTitle />
      <ClassesIntro config={RENT_GEAR_CONFIG} />
      <ClassesPricing config={RENT_GEAR_CONFIG} />
      <ClassesBenefits config={RENT_GEAR_CONFIG} />
      <ClassesSteps config={RENT_GEAR_CONFIG} />
      <EquipmentKite />
      <EquipmentWing />
      <ClassesGallery config={RENT_GEAR_CONFIG} />
    </>
  )
}

export default RentGearPage

