import NewsletterForm from './NewsletterForm'
import Reveal from '../../components/ui/Reveal'
import { useT } from '../../i18n/useT'

export default function NewsletterBand() {
  const { t } = useT()
  return (
    <section className="flow-gradient relative overflow-hidden bg-gradient-to-r from-cosmos via-fuchsia-600 to-gold px-5 md:px-10 py-20">
      <div className="orb-float pointer-events-none absolute -top-20 left-10 h-[260px] w-[260px] rounded-full bg-white/20 blur-[90px]" />
      <div className="relative max-w-3xl mx-auto text-center">
        <Reveal variant="blur">
          <h2 className="font-heavy font-black italic uppercase text-4xl md:text-6xl text-white tracking-tighter leading-none drop-shadow-[0_6px_24px_rgba(60,10,90,0.35)]">
            {t('newsletter.title')}
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 text-white/90 text-lg">{t('newsletter.text')}</p>
        </Reveal>
        <Reveal variant="zoom" delay={240} className="mt-8 max-w-xl mx-auto">
          <NewsletterForm variant="pill" />
        </Reveal>
      </div>
    </section>
  )
}
