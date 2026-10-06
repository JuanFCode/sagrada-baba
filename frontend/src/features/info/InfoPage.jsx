import { whatsappUrl } from '../../lib/config'
import { formatPrice, imageUrl } from '../../lib/format'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { useSettings } from '../store/store.store'

// Info (/info): políticas, horarios y condiciones. Diseño inspirado en
// sluggers.com/pages/about-us: portada oscura con estrellas (texto + imagen), sección
// clara con tarjetas escalonadas y títulos con brillo de color, y banda de cierre.

const SCHEDULE = [
  ['Lunes a viernes', '10:00 AM — 10:00 PM'],
  ['Sábados', '11:00 AM — 11:00 PM'],
  ['Domingos', '12:00 PM — 9:00 PM'],
]

// Título con contorno de color (rosa/celeste) como los de la referencia.
const glow = 'font-space uppercase text-ink [text-shadow:2px_2px_0_#f0abfc,-2px_-2px_0_#7dd3fc]'

function Feature({ tile, title, children, offset = '' }) {
  return (
    <article className={`flex flex-col items-center text-center ${offset}`}>
      <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-[0_24px_40px_rgba(20,10,40,0.25)]">{tile}</div>
      <h3 className={`mt-6 text-2xl md:text-3xl ${glow}`}>{title}</h3>
      <p className="mt-3 max-w-xs text-ink/55 leading-relaxed">{children}</p>
    </article>
  )
}

export default function InfoPage() {
  const { whatsappNumber, shippingFee, heroCharacterImage } = useSettings()
  const character = imageUrl(heroCharacterImage || 'personaje-principal.webp')

  return (
    <>
      <Header overlay />
      <main>
        {/* Portada */}
        <section className="bg-starfield relative overflow-hidden px-5 md:px-10 pt-32 md:pt-40 pb-20 md:pb-24">
          <div className="max-w-7xl mx-auto grid md:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <div>
              <p className="font-heavy font-extrabold uppercase tracking-[0.3em] text-sm text-white/60">Información importante</p>
              <h1 className="mt-3 font-space uppercase text-white text-5xl md:text-7xl leading-none">Ten en cuenta</h1>
              <p className="mt-4 font-space uppercase text-xl md:text-2xl bg-gradient-to-r from-sky-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
                Políticas, horarios y condiciones del ritual
              </p>
              <p className="mt-6 max-w-xl text-white/75 text-lg leading-relaxed">
                Todo lo que necesitas saber antes de pedir: cómo pagar, cuándo atendemos, cuánto tarda tu pedido y cómo
                cuidamos tu privacidad.
              </p>
            </div>
            <figure className="relative">
              <div className="rotate-2 overflow-hidden rounded-3xl border-2 border-white/80 shadow-2xl">
                <div className="relative aspect-[4/3]">
                  <img src="/images/ritual-escena.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <img src={character} alt="" className="ritual-sway absolute bottom-[4%] left-1/2 h-[88%] -translate-x-1/2 drop-shadow-[0_18px_20px_rgba(0,0,0,0.35)]" />
                </div>
              </div>
              <figcaption className="mt-4 text-right font-heavy font-black italic uppercase text-sm text-white">Siempre a tu servicio</figcaption>
            </figure>
          </div>
          <div className="mt-10 flex justify-center text-fuchsia-300" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m6 7 6 6 6-6M6 13l6 6 6-6" />
            </svg>
          </div>
        </section>

        {/* Cómo funciona */}
        <section className="bg-white px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-6xl mx-auto">
            <h2 className={`text-center text-4xl md:text-6xl ${glow}`}>Cómo funciona el ritual</h2>
            <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8 items-start">
              <Feature
                title="Formas de pago"
                tile={
                  <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-300 via-fuchsia-300 to-violet-400 p-6">
                    <span className="font-space uppercase text-ink text-4xl md:text-5xl leading-none">Efectivo</span>
                    <span className="font-heavy font-black italic uppercase text-ink/70">o</span>
                    <span className="font-space uppercase text-ink text-3xl md:text-4xl leading-none">Transferencia</span>
                  </div>
                }
              >
                Aceptamos <strong className="text-ink">efectivo contra entrega</strong> y transferencia bancaria. Consulta
                los datos al momento de tu pedido.
              </Feature>
              <Feature
                offset="md:mt-12"
                title="Tiempo de entrega"
                tile={
                  <div className="relative h-full">
                    <img src="/images/ritual-escena.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <img src={character} alt="" className="ritual-float absolute bottom-[6%] left-1/2 h-[78%] -translate-x-1/2" />
                    <span className="absolute inset-x-0 top-6 text-center font-space uppercase text-3xl text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.5)]">
                      A tu puerta
                    </span>
                  </div>
                }
              >
                El tiempo de entrega puede <strong className="text-ink">variar según la zona, horario y condiciones del momento</strong>.
                {shippingFee > 0 && ` El domicilio cuesta ${formatPrice(shippingFee)}.`} Te recomendamos hacer tu pedido con anticipación.
              </Feature>
              <Feature
                offset="md:mt-24"
                title="Calidad garantizada"
                tile={
                  <div className="bg-starfield relative h-full">
                    <img src="/images/product-vera-22k.webp" alt="" className="absolute left-[8%] bottom-[14%] w-[44%] -rotate-6" />
                    <img src="/images/sluggers/sluggers-infused-preroll-1-5g-33-1.webp" alt="" className="absolute left-1/2 top-[10%] h-[70%] -translate-x-1/2 rotate-3" />
                    <img src="/images/product-kik.webp" alt="" className="absolute right-[6%] bottom-[10%] w-[44%] rotate-6" />
                    <span className="absolute inset-x-0 bottom-4 text-center font-space uppercase text-2xl text-white">100% original</span>
                  </div>
                }
              >
                Todos nuestros productos son <strong className="text-ink">verificados y de la mejor calidad</strong> del mercado.
                Trabajamos únicamente con proveedores confiables.
              </Feature>
            </div>

            <div className="mt-24 grid gap-10 md:grid-cols-2 items-start">
              <div>
                <h2 className={`text-3xl md:text-4xl ${glow}`}>Horarios de atención</h2>
                <dl className="mt-6 overflow-hidden rounded-2xl border-2 border-ink">
                  {SCHEDULE.map(([days, hours]) => (
                    <div key={days} className="grid grid-cols-[45%_1fr] border-t border-ink/20 first:border-t-0">
                      <dt className="bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 px-5 py-4 font-heavy font-black italic uppercase text-ink">
                        {days}
                      </dt>
                      <dd className="bg-ink px-5 py-4 font-heavy font-black italic uppercase tracking-wide text-white">{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 className={`text-3xl md:text-4xl ${glow}`}>Discreción total</h2>
                <p className="mt-6 text-lg text-ink/60 leading-relaxed">
                  Todas las entregas se realizan con total <strong className="text-ink">discreción y confidencialidad</strong>.
                  Tu privacidad es nuestra prioridad absoluta.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="bg-gradient-to-r from-sky-200 via-fuchsia-200 to-violet-300 px-5 md:px-10 py-16 md:py-20">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h2 className="font-space uppercase text-ink text-3xl md:text-5xl leading-none">El ritual de lo prohibido</h2>
              <p className="mt-3 font-heavy font-bold uppercase tracking-[0.25em] text-sm text-ink/70">Sagrada Baba — siempre a tu servicio</p>
            </div>
            <a
              href={whatsappUrl(whatsappNumber, 'Hola! Tengo una pregunta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-ink px-8 py-4 text-center font-heavy font-extrabold uppercase text-white shadow-lg hover:bg-glow transition-colors"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
