import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Lock } from 'lucide-react'
import { api } from '../../api/client'
import { useAuth } from '../../store/auth'
import { AdminLangSwitch, useAdminDir } from '../../components/admin/AdminLayout'

export default function Login() {
  const { t } = useTranslation()
  const { token, login } = useAuth()
  const nav = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  useAdminDir()
  if (token) return <Navigate to="/admin" replace />

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const { token } = await api('/api/admin/login', { method: 'POST', body: { password } })
      login(token)
      nav('/admin')
    } catch (err) {
      setError(err.key)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-blush px-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-8">
        <div className="flex justify-between"><Lock className="text-brand" /><AdminLangSwitch /></div>
        <h1 className="font-display text-2xl">{t('admin.login.title')}</h1>
        <div>
          <label className="label" htmlFor="pw">{t('admin.login.password')}</label>
          <input id="pw" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus required />
        </div>
        {error && <p className="text-sm text-red-700">{t(error)}</p>}
        <button className="btn-primary w-full" disabled={busy}>{t('admin.login.submit')}</button>
      </form>
    </div>
  )
}
