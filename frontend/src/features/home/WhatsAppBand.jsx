import { whatsappUrl } from '../../lib/config'
import { useSettings } from '../store/store.store'
import Reveal from '../../components/ui/Reveal'
import HomeHeading from './HomeHeading'
import { useT } from '../../i18n/useT'

const STEPS = [
  ['steps.1.title', 'steps.1.text'],
  ['steps.2.title', 'steps.2.text'],
  ['steps.3.title', 'steps.3.text'],
]

// Banda oscura con fondo cósmico (en el lugar del localizador de tiendas del referente).
export default function WhatsAppBand() {
  const { whatsappNumber } = useSettings()
  const { t } = useT()

  return (
    <section className="relative overflow-hidden bg-ink px-5 md:px-10 py-24 md:py-32">
      <img src="/images/cosmos-hero.webp" alt="" className="scene-drift absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="orb-float pointer-events-none absolute top-10 left-1/4 h-[320px] w-[320px] rounded-full bg-cosmos/35 blur-[110px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/40 to-ink/90" />
      <div className="relative max-w-5xl mx-auto">
        <HomeHeading dark eyebrow={t('steps.eyebrow')} title={t('steps.title')} />
        <ol className="grid md:grid-cols-3 gap-4">
          {STEPS.map(([title, text], i) => (
            <Reveal as="li" key={title} variant="zoom" delay={i * 140}>
              <div className="group h-full rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 p-6 text-white hover:bg-white/15 hover:border-lime/40 hover:-translate-y-1 transition-all duration-300">
                <span className="inline-block font-heavy font-black italic text-5xl text-lime drop-shadow-[0_0_18px_rgba(201,167,255,0.6)] transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6">
                  {i + 1}
                </span>
                <p className="mt-2 font-heavy font-black uppercase text-xl">{t(title)}</p>
                <p className="mt-1 text-white/70">{t(text)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal variant="zoom" delay={300} className="mt-12 text-center">
          <a
            href={whatsappUrl(whatsappNumber, t('wa.order'))}
            target="_blank"
            rel="noopener noreferrer"
            className="ritual-cta relative inline-flex items-center gap-3 rounded-full bg-glow px-10 py-4 font-heavy font-black uppercase text-lg text-white shadow-xl hover:scale-105 transition-transform"
          >
            {t('wa.cta')}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
