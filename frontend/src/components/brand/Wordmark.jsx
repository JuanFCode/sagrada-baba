import { useT } from '../../i18n/useT'

// Logo "sagrada baba" de letras de felpa morada (render 3D con fondo transparente).
// `tagline` agrega el lema debajo; toma el color de `currentColor`.
export default function Wordmark({ className = '', tagline = false }) {
  const { t } = useT()
  const logo = (
    <img
      src="/images/logo-sagrada-baba.webp"
      alt="Sagrada Baba"
      width="1200"
      height="563"
      className={tagline ? 'w-full h-auto' : className}
    />
  )
  if (!tagline) return logo

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {logo}
      <span className="mt-1 font-heavy font-extrabold text-[0.65rem] tracking-[0.6em] pl-[0.6em] whitespace-nowrap">
        {t('tagline')}
      </span>
    </div>
  )
}
