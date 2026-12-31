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
import { WAVE_RIDING_CONFIG } from '../../sections/ClassesPage/classesData.js'

function WaveRidingCoachingPage() {
  const { currentLang } = useI18n()

  return (
    <>
      <SEO
        titleKey="seo.waveRidingTitle"
        descKey="seo.waveRidingDesc"
        titleFallback="Wave Riding Coaching in Máncora | Surf & Kite Waves | Mancora Kite Club"
        descFallback="Take your wave riding to the next level in Northern Peru. Custom wave kitesurfing and surfing coaching on Máncora's legendary point breaks. Learn from local pros!"
        canonicalPath={localizePath('/services/wave-riding-coaching', currentLang)}
        hreflang={{
          en: '/services/wave-riding-coaching',
          es: '/esp/services/wave-riding-coaching',
          fr: '/fr/services/wave-riding-coaching',
          default: '/services/wave-riding-coaching',
        }}
      />
      <SchemaOrg type="Course" serviceKey="waveRiding" />

      <ClassesHero config={WAVE_RIDING_CONFIG} />
      <TrustBadges variant="marquee" showTitle />
      <ClassesIntro config={WAVE_RIDING_CONFIG} />
      <ClassesPricing config={WAVE_RIDING_CONFIG} />
      <ClassesBenefits config={WAVE_RIDING_CONFIG} />
      <ClassesSteps config={WAVE_RIDING_CONFIG} />
      <ClassesGallery config={WAVE_RIDING_CONFIG} />
    </>
  )
}

export default WaveRidingCoachingPage

