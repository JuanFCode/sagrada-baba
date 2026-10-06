import { useT } from '../../i18n/useT'

export default function QuantityInput({ value, onChange, max }) {
  const { t } = useT()
  const button = 'h-9 w-9 flex items-center justify-center text-paper hover:text-brasa disabled:opacity-30'
  return (
    <div className="inline-flex items-center rounded-full border border-paper/20 px-1 font-mono">
      <button type="button" aria-label={t('qty.less')} className={button} onClick={() => onChange(value - 1)}>
        −
      </button>
      <span className="w-8 text-center text-sm" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label={t('qty.more')}
        className={button}
        disabled={max != null && value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}
