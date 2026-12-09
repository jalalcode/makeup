import { useEffect, useMemo } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDefaultSlug, usePublicPage, track } from '../hooks/usePublic'
import { useAuth } from '../store/auth'
import LandingPage from '../components/landing/LandingPage'
import { dirOf } from '../i18n'

function pickLang(page, wanted) {
  // ?lang=fr in the link wins; otherwise the page's default language (predictable for ads)
  return wanted && page.langs.includes(wanted) ? wanted : page.default_lang
}

export function HomeRedirect() {
  const { data, isLoading } = useDefaultSlug()
  const { t } = useTranslation()
  if (isLoading) return null
  if (data?.slug) return <Navigate to={`/${data.slug}`} replace />
  return <div className="p-16 text-center text-muted">{t('landing.no_page')}</div>
}

export default function LandingRoute() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const { data: page, isLoading, isError } = usePublicPage(slug)
  const { t } = useTranslation()
  const isAdmin = !!useAuth((s) => s.token)
  const lang = useMemo(() => (page ? pickLang(page, params.get('lang')) : null), [page, params])

  useEffect(() => {
    if (!lang) return
    document.documentElement.lang = lang
    document.documentElement.dir = dirOf(lang)
  }, [lang])

  // one view per page per browser session; admin visits are not counted
  useEffect(() => {
    if (!page || !lang || isAdmin) return
    const key = `viewed:${page.slug}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    track(page.slug, 'view', lang)
  }, [page, lang, isAdmin])

  if (isLoading) return <div className="grid min-h-screen place-items-center text-muted">…</div>
  if (isError || !page) return <div className="grid min-h-screen place-items-center text-xl text-muted">{t('landing.not_found')}</div>

  return (
    <>
      {isAdmin && !page.published && (
        <div className="bg-amber-100 py-2 text-center text-sm font-semibold text-amber-900">{t('admin.editor.draft_banner')}</div>
      )}
      <LandingPage page={page} lang={lang} onLang={(l) => setParams({ lang: l }, { replace: true })} />
    </>
  )
}
