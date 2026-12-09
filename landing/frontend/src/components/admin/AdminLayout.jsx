import { useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LayoutGrid, LogOut, Users } from 'lucide-react'
import { useAuth } from '../../store/auth'
import { dirOf, LANGS } from '../../i18n'

export function AdminLangSwitch() {
  const { i18n } = useTranslation()
  return (
    <select className="input w-auto py-1.5" value={i18n.resolvedLanguage} onChange={(e) => i18n.changeLanguage(e.target.value)} aria-label="language">
      {LANGS.map((l) => <option key={l} value={l}>{{ ar: 'العربية', fr: 'Français', en: 'English' }[l]}</option>)}
    </select>
  )
}

export function useAdminDir() {
  const { i18n } = useTranslation()
  useEffect(() => {
    const l = i18n.resolvedLanguage || 'ar'
    document.documentElement.lang = l
    document.documentElement.dir = dirOf(l)
  }, [i18n.resolvedLanguage])
}

export default function AdminLayout() {
  const { t } = useTranslation()
  const logout = useAuth((s) => s.logout)
  const nav = useNavigate()
  useAdminDir()
  const link = ({ isActive }) => `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-black/5'}`
  return (
    <div className="min-h-screen bg-[#f6f3f5]">
      <header className="sticky top-0 z-30 border-b border-black/5 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <span className="font-display me-4 text-lg text-brand">{t('admin.title')}</span>
          <NavLink to="/admin" end className={link}><LayoutGrid size={16} /> {t('admin.nav.pages')}</NavLink>
          <NavLink to="/admin/leads" className={link}><Users size={16} /> {t('admin.nav.leads')}</NavLink>
          <div className="ms-auto flex items-center gap-2">
            <AdminLangSwitch />
            <button className="btn-ghost" onClick={() => { logout(); nav('/admin/login') }}><LogOut size={16} className="rtl:rotate-180" /> {t('admin.logout')}</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6"><Outlet /></main>
    </div>
  )
}
