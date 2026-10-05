export default function TextField({ label, hint, as: Component = 'input', className = '', ...inputProps }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="font-heavy font-bold text-xs text-bruma tracking-wide uppercase">{label}</span>
      <Component
        {...inputProps}
        className="rounded-2xl bg-white/5 border border-paper/20 px-4 py-3 text-paper placeholder:text-bruma/70 focus:outline-none focus:border-glow"
      />
      {hint && <span className="font-mono text-[11px] text-bruma">{hint}</span>}
    </label>
  )
}
