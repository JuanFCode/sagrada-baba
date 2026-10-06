import { Link } from 'react-router-dom'
import { useT } from '../../i18n/useT'

// Título de sección del inicio: grande, condensado, con enlace opcional a la derecha.
export default function SectionTitle({ eyebrow, title, linkTo, linkLabel }) {
  const { t } = useT()
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
      <div>
        {eyebrow && <p className="font-impact text-resina text-sm tracking-[0.3em] mb-1">{eyebrow}</p>}
        <h2 className="font-impact text-5xl md:text-7xl tracking-wide text-paper leading-none">{title}</h2>
      </div>
      {linkTo && (
        <Link to={linkTo} className="font-impact tracking-widest text-brasa hover:text-paper">
          {linkLabel ?? t('section.viewAll')}
        </Link>
      )}
    </div>
  )
}
