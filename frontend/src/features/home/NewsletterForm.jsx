import { useState } from 'react'
import { subscribe } from '../store/store.api'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: 'loading', message: '' })
    try {
      await subscribe(email)
      setEmail('')
      setStatus({ type: 'ok', message: '¡Listo! Ya estás en la lista.' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex">
        <input
          type="email"
          required
          placeholder="tu@correo.com"
          aria-label="Correo para el newsletter"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 min-w-0 bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
        />
        <button
          type="submit"
          disabled={status.type === 'loading'}
          className="font-impact tracking-widest bg-brasa text-void px-5 hover:bg-paper transition-colors disabled:opacity-50"
        >
          UNIRME
        </button>
      </div>
      {status.message && (
        <p className={`mt-2 font-mono text-xs ${status.type === 'error' ? 'text-brasa' : 'text-resina'}`}>{status.message}</p>
      )}
    </form>
  )
}
