import { Link } from 'react-router-dom'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import AuthCard from './AuthCard'
import { login } from './auth.api'
import { useAuthForm } from './useAuthForm'

export default function LoginPage() {
  const { values, error, loading, handleChange, handleSubmit } = useAuthForm({ email: '', password: '' }, login)

  return (
    <AuthCard
      eyebrow="BIENVENIDO DE VUELTA"
      title="Iniciar sesión"
      footer={
        <>
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-resina hover:text-paper">
            Regístrate
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField label="Correo" type="email" name="email" autoComplete="email" required value={values.email} onChange={handleChange} />
        <TextField label="Contraseña" type="password" name="password" autoComplete="current-password" required value={values.password} onChange={handleChange} />
        {error && <p className="text-brasa text-sm font-mono">{error}</p>}
        <Button type="submit" disabled={loading} className="mt-2">
          {loading ? 'INGRESANDO…' : 'INGRESAR'}
        </Button>
      </form>
    </AuthCard>
  )
}
