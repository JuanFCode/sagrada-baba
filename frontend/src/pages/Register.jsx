import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../services/authService'
import { useAuthStore } from '../store/authStore'

export default function Register() {
  const navigate = useNavigate()
  const setSession = useAuthStore((state) => state.setSession)

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token, user } = await register(form)
      setSession(token, user)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-void px-6">
      <div className="w-full max-w-md border border-paper/10 bg-ritual/40 p-8 md:p-10">
        <p className="font-impact text-resina text-xs tracking-[0.3em] mb-2">ÚNETE AL RITUAL</p>
        <h1 className="font-display text-3xl text-paper mb-8">Crear cuenta</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs text-bruma tracking-wide">NOMBRE</span>
            <input
              type="text"
              name="name"
              required
              minLength={2}
              value={form.name}
              onChange={handleChange}
              className="bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs text-bruma tracking-wide">CORREO</span>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs text-bruma tracking-wide">CONTRASEÑA</span>
            <input
              type="password"
              name="password"
              required
              minLength={8}
              value={form.password}
              onChange={handleChange}
              className="bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
            />
            <span className="font-mono text-[11px] text-bruma">Mínimo 8 caracteres.</span>
          </label>

          {error && <p className="text-brasa text-sm font-mono">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 font-impact tracking-widest text-sm bg-glow text-void py-3 hover:bg-brasa transition-colors disabled:opacity-50"
          >
            {loading ? 'CREANDO…' : 'CREAR CUENTA'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-bruma">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-resina hover:text-paper">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
