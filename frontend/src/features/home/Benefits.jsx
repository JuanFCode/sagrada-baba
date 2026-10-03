const BENEFITS = [
  { title: 'PAGO CONTRA ENTREGA', text: 'Pagas al recibir, en efectivo o transferencia.' },
  { title: 'ENTREGA DISCRETA', text: 'Empaque sin marcas. Tu privacidad primero.' },
  { title: 'CALIDAD VERIFICADA', text: 'Solo proveedores confiables y productos originales.' },
  { title: 'ATENCIÓN POR WHATSAPP', text: 'Te acompañamos antes, durante y después del pedido.' },
]

export default function Benefits() {
  return (
    <section className="border-y border-paper/10 bg-ritual/30 px-5 md:px-10 py-14">
      <ul className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {BENEFITS.map((benefit) => (
          <li key={benefit.title}>
            <p className="font-impact text-2xl tracking-wide text-brasa leading-none">{benefit.title}</p>
            <p className="mt-2 text-sm text-bruma">{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
