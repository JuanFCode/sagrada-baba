import { imageUrl } from '../../lib/format'
import { coverFor } from '../../lib/categoryCovers'
import { whatsappUrl } from '../../lib/config'
import { useSettings } from '../../features/store/store.store'
import { useT } from '../../i18n/useT'
import Reveal from './Reveal'

const DROPS = [
  { left: 24, delay: 0.6, duration: 6.5 },
  { left: 58, delay: 2.8, duration: 7.5 },
  { left: 80, delay: 4.6, duration: 6.8 },
]

// Categoría sin productos todavía: la portada flota con su baba goteando, el mensaje
// "pronto" y un botón para preguntar por WhatsApp.
export default function ComingSoon({ category }) {
  const { t, tx } = useT()
  const { whatsappNumber } = useSettings()

  return (
    <Reveal variant="zoom" className="mx-auto max-w-md py-10 text-center">
      <div className="relative mx-auto w-56 md:w-64">
        <div className="lineup-float overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(139,63,251,0.35)] ring-1 ring-white/10">
          <img src={imageUrl(coverFor(category))} alt="" width="800" height="800" className="aspect-square w-full object-cover" />
        </div>
        <span className="baba-line" aria-hidden="true">
          {DROPS.map((drop) => (
            <span
              key={drop.left}
              className="slime-drop is-sm"
              style={{ left: `${drop.left}%`, '--drip-delay': `${drop.delay}s`, '--drip-duration': `${drop.duration}s` }}
            />
          ))}
        </span>
      </div>
      <p className="mt-10 font-heavy font-black italic uppercase text-2xl md:text-3xl text-white tracking-tight">
        {category ? tx(category, 'name') : ''}
      </p>
      <p className="mt-2 text-bruma">{t('category.empty')}</p>
      <a
        href={whatsappUrl(whatsappNumber, t('wa.question'))}
        target="_blank"
        rel="noopener noreferrer"
        className="ritual-cta relative mt-6 inline-flex rounded-full bg-glow px-8 py-3 font-heavy font-black uppercase text-sm text-white hover:scale-105 transition-transform"
      >
        {t('wa.cta')}
      </a>
    </Reveal>
  )
}
