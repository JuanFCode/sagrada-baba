import { useState } from 'react'
import { subscribe } from '../store/store.api'
import { useT } from '../../i18n/useT'

const VARIANTS = {
  // Footer oscuro
  default: {
    wrapper: 'flex',
    input: 'flex-1 min-w-0 rounded-l-full bg-white/10 border border-white/20 px-5 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-lime',
    button: 'rounded-r-full bg-lime px-6 font-heavy font-black uppercase text-ink hover:bg-white',
    ok: 'text-lime',
    error: 'text-red-300',
  },
  // Banda de color del inicio
  pill: {
    wrapper: 'flex rounded-full bg-white p-1.5 shadow-2xl',
    input: 'flex-1 min-w-0 rounded-full px-5 py-3 text-ink placeholder:text-zinc-400 focus:outline-none',
    button: 'rounded-full bg-ink px-6 md:px-8 font-heavy font-black uppercase text-white hover:bg-cosmos',
    ok: 'text-white',
    error: 'text-white',
  },
}

export default function NewsletterForm({ variant = 'default' }) {
  const styles = VARIANTS[variant]
  const [email, setEmail] = useState('')
  const { t } = useT()
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: 'loading', message: '' })
    try {
      await subscribe(email)
      setEmail('')
      setStatus({ type: 'ok', message: t('newsletter.ok') })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.wrapper}>
        <input
          type="email"
          required
          placeholder={t('newsletter.placeholder')}
          aria-label={t('newsletter.aria')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
        />
        <button type="submit" disabled={status.type === 'loading'} className={`${styles.button} transition-colors disabled:opacity-50`}>
          {t('newsletter.submit')}
        </button>
      </div>
      {status.message && <p className={`mt-3 font-heavy font-bold text-sm ${status.type === 'error' ? styles.error : styles.ok}`}>{status.message}</p>}
    </form>
  )
}
