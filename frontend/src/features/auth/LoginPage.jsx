import { Link } from 'react-router-dom'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import AuthCard from './AuthCard'
import { login } from './auth.api'
import { useAuthForm } from './useAuthForm'
import { useT } from '../../i18n/useT'

export default function LoginPage() {
  const { values, error, loading, handleChange, handleSubmit } = useAuthForm({ email: '', password: '' }, login)
  const { t } = useT()

  return (
    <AuthCard
      eyebrow={t('auth.loginEyebrow')}
      title={t('auth.loginTitle')}
      footer={
        <>
          {t('auth.noAccount')}{' '}
          <Link to="/registro" className="text-resina hover:text-paper">
            {t('auth.registerLink')}
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField label={t('auth.email')} type="email" name="email" autoComplete="email" required value={values.email} onChange={handleChange} />
        <TextField label={t('auth.password')} type="password" name="password" autoComplete="current-password" required value={values.password} onChange={handleChange} />
        {error && <p className="text-brasa text-sm font-mono">{error}</p>}
        <Button type="submit" disabled={loading} className="mt-2">
          {loading ? t('auth.signingIn') : t('auth.signIn')}
        </Button>
      </form>
    </AuthCard>
  )
}
