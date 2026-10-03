import { Link } from 'react-router-dom'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import AuthCard from './AuthCard'
import { register } from './auth.api'
import { useAuthForm } from './useAuthForm'

export default function RegisterPage() {
  const { values, error, loading, handleChange, handleSubmit } = useAuthForm(
    { name: '', email: '', password: '' },
    register
  )

  return (
    <AuthCard
      eyebrow="ÚNETE AL RITUAL"
      title="Crear cuenta"
      footer={
        <>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-resina hover:text-paper">
            Inicia sesión
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField label="Nombre" name="name" autoComplete="name" required minLength={2} value={values.name} onChange={handleChange} />
        <TextField label="Correo" type="email" name="email" autoComplete="email" required value={values.email} onChange={handleChange} />
        <TextField
          label="Contraseña"
          type="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          hint="Mínimo 8 caracteres."
          value={values.password}
          onChange={handleChange}
        />
        {error && <p className="text-brasa text-sm font-mono">{error}</p>}
        <Button type="submit" disabled={loading} className="mt-2">
          {loading ? 'CREANDO…' : 'CREAR CUENTA'}
        </Button>
      </form>
    </AuthCard>
  )
}
