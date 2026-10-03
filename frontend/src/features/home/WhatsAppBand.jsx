import { whatsappUrl } from '../../lib/config'
import { useSettings } from '../store/store.store'
import Reveal from '../../components/ui/Reveal'
import HomeHeading from './HomeHeading'

const STEPS = [
  ['Arma tu carrito', 'Elige tus productos en la tienda.'],
  ['Confirma por WhatsApp', 'Te respondemos y coordinamos la entrega.'],
  ['Paga al recibir', 'Efectivo o transferencia, entrega discreta.'],
]

// Banda oscura con fondo cósmico (en el lugar del localizador de tiendas del referente).
export default function WhatsAppBand() {
  const { whatsappNumber } = useSettings()

  return (
    <section className="relative overflow-hidden bg-ink px-5 md:px-10 py-24 md:py-32">
      <img src="/images/cosmos-hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/40 to-ink/90" />
      <div className="relative max-w-5xl mx-auto">
        <HomeHeading dark eyebrow="Así de fácil" title="Pide en 3 pasos" />
        <ol className="grid md:grid-cols-3 gap-4">
          {STEPS.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 120} className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 p-6 text-white">
              <span className="font-heavy font-black italic text-5xl text-lime">{i + 1}</span>
              <p className="mt-2 font-heavy font-black uppercase text-xl">{title}</p>
              <p className="mt-1 text-white/70">{text}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <a
            href={whatsappUrl(whatsappNumber, 'Hola! Quiero hacer un pedido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-4 font-heavy font-black uppercase text-lg text-ink shadow-xl hover:scale-105 transition-transform"
          >
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
