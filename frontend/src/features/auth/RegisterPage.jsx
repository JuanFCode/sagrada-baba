import { Link } from 'react-router-dom'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import AuthCard from './AuthCard'
import { register } from './auth.api'
import { useAuthForm } from './useAuthForm'
import { useT } from '../../i18n/useT'

export default function RegisterPage() {
  const { values, error, loading, handleChange, handleSubmit } = useAuthForm(
    { name: '', email: '', password: '' },
    register
  )
  const { t } = useT()

  return (
    <AuthCard
      eyebrow={t('auth.registerEyebrow')}
      title={t('auth.registerTitle')}
      footer={
        <>
          {t('auth.haveAccount')}{' '}
          <Link to="/login" className="text-resina hover:text-paper">
            {t('auth.loginLink')}
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField label={t('auth.name')} name="name" autoComplete="name" required minLength={2} value={values.name} onChange={handleChange} />
        <TextField label={t('auth.email')} type="email" name="email" autoComplete="email" required value={values.email} onChange={handleChange} />
        <TextField
          label={t('auth.password')}
          type="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          hint={t('auth.passwordHint')}
          value={values.password}
          onChange={handleChange}
        />
        {error && <p className="text-brasa text-sm font-mono">{error}</p>}
        <Button type="submit" disabled={loading} className="mt-2">
          {loading ? t('auth.creating') : t('auth.create')}
        </Button>
      </form>
    </AuthCard>
  )
}
