// Botones con el estilo del hero: píldora redondeada en Montserrat extra negrita.
const VARIANTS = {
  primary: 'bg-glow text-white shadow-lg shadow-glow/25 hover:bg-lime hover:text-ink',
  outline: 'border border-paper/25 text-paper hover:border-lime hover:text-lime',
  danger: 'border border-brasa/50 text-brasa hover:bg-brasa hover:text-ink',
}

const SIZES = {
  sm: 'text-xs px-4 py-2.5',
  md: 'text-sm px-6 py-3.5',
}

export default function Button({ variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button
      {...props}
      className={`rounded-full font-heavy font-extrabold uppercase tracking-wide transition-colors disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    />
  )
}
