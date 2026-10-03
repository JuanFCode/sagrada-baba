const VARIANTS = {
  primary: 'bg-glow text-void hover:bg-brasa',
  outline: 'border border-paper/20 text-paper hover:border-glow hover:text-glow',
  danger: 'border border-brasa/40 text-brasa hover:bg-brasa hover:text-void',
}

const SIZES = {
  sm: 'text-xs px-3 py-2',
  md: 'text-sm px-5 py-3',
}

export default function Button({ variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button
      {...props}
      className={`font-impact tracking-widest transition-colors disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    />
  )
}
