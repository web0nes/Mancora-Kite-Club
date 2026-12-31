import { FaWhatsapp } from 'react-icons/fa'
import FullscreenHero from '../../components/ui/FullscreenHero.jsx'
import { buildWhatsAppUrl, WEBONES_WHATSAPP_NUMBER } from '../../lib/whatsapp.js'
import { useI18n } from '../../app/providers/i18nContext.js'
import { HOME_HERO_SLIDES } from './homeContent.js'

function Hero() {
  const { t } = useI18n()

  return (
    <FullscreenHero
      eyebrow={t('hero.eyebrow')}
      title={t('hero.title')}
      subtitle={t('hero.subtitle')}
      slides={HOME_HERO_SLIDES}
      actions={[
        {
          href: buildWhatsAppUrl(t('hero.whatsappMessage'), WEBONES_WHATSAPP_NUMBER),
          label: t('hero.cta'),
          icon: FaWhatsapp,
          external: true,
        },
      ]}
    />
  )
}

export default Hero
