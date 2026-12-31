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
import TrustBadges from '../../sections/common/TrustBadges.jsx'
import { TRIPS_DOWNWINDS_CONFIG } from '../../sections/ClassesPage/classesData.js'

function TripsDownwindsPage() {
  const { currentLang } = useI18n()

  return (
    <>
      <SEO
        titleKey="seo.tripsDownwindsTitle"
        descKey="seo.tripsDownwindsDesc"
        titleFallback="Kitesurf Trips & Downwinders in Northern Peru | Mancora Kite Club"
        descFallback="Embark on epic downwinders and kitesurf trips along the Northern Peruvian coast. Discover secret spots, local guides, and custom support vehicles. Book your trip!"
        canonicalPath={localizePath('/services/trips-downwinds', currentLang)}
        hreflang={{
          en: '/services/trips-downwinds',
          es: '/esp/services/trips-downwinds',
          fr: '/fr/services/trips-downwinds',
          default: '/services/trips-downwinds',
        }}
      />
      <SchemaOrg type="Course" serviceKey="tripsDownwinds" />

      <ClassesHero config={TRIPS_DOWNWINDS_CONFIG} />
      <TrustBadges variant="marquee" showTitle />
      <ClassesIntro config={TRIPS_DOWNWINDS_CONFIG} />
      <ClassesPricing config={TRIPS_DOWNWINDS_CONFIG} />
      <ClassesBenefits config={TRIPS_DOWNWINDS_CONFIG} />
      <ClassesSteps config={TRIPS_DOWNWINDS_CONFIG} />
      <ClassesGallery config={TRIPS_DOWNWINDS_CONFIG} />
    </>
  )
}

export default TripsDownwindsPage
