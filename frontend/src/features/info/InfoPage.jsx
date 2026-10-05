import { whatsappUrl } from '../../lib/config'
import PageLayout from '../../components/layout/PageLayout'
import { useSettings } from '../store/store.store'
import { formatPrice } from '../../lib/format'

const SCHEDULE = [
  ['Lunes a viernes', '10:00 a. m. — 10:00 p. m.'],
  ['Sábados', '11:00 a. m. — 11:00 p. m.'],
  ['Domingos', '12:00 p. m. — 9:00 p. m.'],
]

function Block({ title, children }) {
  return (
    <section className="rounded-3xl border border-paper/10 bg-ritual/30 p-6 md:p-8">
      <h2 className="font-impact text-3xl tracking-wide text-brasa">{title}</h2>
      <div className="mt-3 text-bruma leading-relaxed">{children}</div>
    </section>
  )
}

export default function InfoPage() {
  const { whatsappNumber, shippingFee } = useSettings()

  return (
    <PageLayout eyebrow="TEN EN CUENTA" title="PAGOS Y ENTREGAS" width="lg">
      <div className="grid md:grid-cols-2 gap-5">
        <Block title="FORMAS DE PAGO">
          Efectivo contra entrega o transferencia bancaria. Los datos de la cuenta te los enviamos por WhatsApp al confirmar el pedido.
        </Block>
        <Block title="DOMICILIO">
          {shippingFee > 0
            ? `El domicilio tiene un costo de ${formatPrice(shippingFee)}.`
            : 'El costo del domicilio depende de tu zona y se confirma por WhatsApp.'}{' '}
          El tiempo de entrega varía según zona, horario y condiciones del momento: pide con anticipación.
        </Block>
        <Block title="HORARIOS">
          <ul className="space-y-1">
            {SCHEDULE.map(([days, hours]) => (
              <li key={days} className="flex justify-between gap-4">
                <span>{days}</span>
                <span className="font-mono text-paper">{hours}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="DISCRECIÓN TOTAL">
          Todas las entregas se hacen con total discreción y confidencialidad. Tu privacidad es nuestra prioridad.
        </Block>
        <Block title="CALIDAD GARANTIZADA">
          Productos verificados y originales, de proveedores confiables.
        </Block>
        <Block title="SOLO MAYORES DE 18">
          Vendemos exclusivamente a mayores de edad. Los productos con nicotina generan adicción.
        </Block>
      </div>

      <a
        href={whatsappUrl(whatsappNumber, 'Hola! Tengo una pregunta.')}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-block rounded-full font-heavy font-extrabold uppercase text-base bg-glow text-white px-8 py-4 shadow-lg hover:brightness-110"
      >
        ESCRÍBENOS POR WHATSAPP
      </a>
    </PageLayout>
  )
}
