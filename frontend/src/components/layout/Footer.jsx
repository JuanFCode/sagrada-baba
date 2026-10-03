import { Link } from 'react-router-dom'
import { whatsappUrl } from '../../lib/config'
import { useCategories, useSettings } from '../../features/store/store.store'
import NewsletterForm from '../../features/home/NewsletterForm'

function Column({ title, children }) {
  return (
    <div>
      <h3 className="font-impact tracking-widest text-paper mb-4">{title}</h3>
      <ul className="space-y-2 text-sm text-bruma">{children}</ul>
    </div>
  )
}

export default function Footer() {
  const categories = useCategories()
  const { whatsappNumber, instagramUrl, tiktokUrl } = useSettings()

  return (
    <footer className="bg-ritual/40 border-t border-paper/10 px-6 md:px-10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <p className="font-display text-2xl text-paper">
            SAGRADA <span className="text-brasa">BABA</span>
          </p>
          <p className="mt-4 text-sm text-bruma max-w-xs">
            Vapes, baterías, destilados y accesorios. Entregas discretas y pago contra entrega.
          </p>
          <div className="mt-6 flex gap-4 font-mono text-xs">
            <a href={whatsappUrl(whatsappNumber, 'Hola!')} target="_blank" rel="noopener noreferrer" className="text-bruma hover:text-paper">
              WHATSAPP
            </a>
            {instagramUrl && (
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-bruma hover:text-paper">
                INSTAGRAM
              </a>
            )}
            {tiktokUrl && (
              <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-bruma hover:text-paper">
                TIKTOK
              </a>
            )}
          </div>
        </div>

        <Column title="TIENDA">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link to={`/categoria/${category.slug}`} className="hover:text-paper">
                {category.name}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="AYUDA">
          <li>
            <Link to="/seguimiento" className="hover:text-paper">
              Rastrear pedido
            </Link>
          </li>
          <li>
            <Link to="/info" className="hover:text-paper">
              Pagos y entregas
            </Link>
          </li>
          <li>
            <Link to="/mis-pedidos" className="hover:text-paper">
              Mis pedidos
            </Link>
          </li>
        </Column>

        <div>
          <h3 className="font-impact tracking-widest text-paper mb-4">ÚNETE AL RITUAL</h3>
          <p className="text-sm text-bruma mb-4">Lanzamientos y promos antes que nadie.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-paper/10 flex flex-col md:flex-row gap-3 justify-between font-mono text-[11px] text-bruma">
        <p>© {new Date().getFullYear()} Sagrada Baba. Todos los derechos reservados.</p>
        <p>Venta exclusiva a mayores de 18 años. Productos con nicotina: sustancia adictiva.</p>
      </div>
    </footer>
  )
}
