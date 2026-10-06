import { LANGS, useLangStore } from './lang.store'

// Selector ES | EN del header.
export default function LangToggle({ className = '' }) {
  const { lang, setLang } = useLangStore()
  return (
    <div role="group" aria-label="Idioma / Language" className={`flex rounded-full border border-white/40 p-0.5 ${className}`}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2.5 py-1 font-heavy font-extrabold uppercase text-xs transition-colors ${
            lang === code ? 'bg-white text-ink' : 'text-white hover:text-lime'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
