import { NavLink } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'

const TABS = [
  { to: '/admin', label: 'Resumen', end: true },
  { to: '/admin/pedidos', label: 'Pedidos' },
  { to: '/admin/productos', label: 'Productos' },
]

export default function AdminLayout({ title, actions, children }) {
  return (
    <PageLayout eyebrow="PANEL" title={title} actions={actions}>
      <nav className="flex gap-1 mb-8 border-b border-paper/10">
        {TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `font-impact tracking-widest text-sm px-4 py-3 -mb-px border-b-2 transition-colors ${
                isActive ? 'border-brasa text-paper' : 'border-transparent text-bruma hover:text-paper'
              }`
            }
          >
            {tab.label.toUpperCase()}
          </NavLink>
        ))}
      </nav>
      {children}
    </PageLayout>
  )
}
