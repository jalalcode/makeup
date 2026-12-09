import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Copy, ExternalLink, Eye, Pencil, Plus, Trash2, UserPlus, X } from 'lucide-react'
import { useCreatePage, useDeletePage, useDuplicatePage, usePages } from '../../hooks/useAdmin'
import { Text, Toggle } from '../../components/admin/Fields'
import { LANGS } from '../../i18n'

const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)

function NewPageDialog({ onClose }) {
  const { t } = useTranslation()
  const nav = useNavigate()
  const create = useCreatePage()
  const [f, setF] = useState({ name: '', slug: '', template: 'course', langs: [...LANGS] })
  const [touched, setTouched] = useState(false)
  const toggleLang = (l, on) => setF({ ...f, langs: on ? LANGS.filter((x) => x === l || f.langs.includes(x)) : f.langs.filter((x) => x !== l) })

  const submit = (e) => {
    e.preventDefault()
    create.mutate(f, { onSuccess: (page) => nav(`/admin/pages/${page.id}`) })
  }
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="card w-full max-w-md space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{t('admin.new.title')}</h2>
          <button type="button" onClick={onClose} aria-label={t('common.close')}><X size={20} /></button>
        </div>
        <Text label={t('admin.new.name')} value={f.name} required
          onChange={(v) => setF({ ...f, name: v, slug: touched ? f.slug : slugify(v) })} />
        <div>
          <Text label={t('admin.new.slug')} value={f.slug} dir="ltr" required pattern="[a-z0-9]+(-[a-z0-9]+)*"
            onChange={(v) => { setTouched(true); setF({ ...f, slug: v.toLowerCase() }) }} />
          <p className="mt-1 text-xs text-muted" dir="ltr">{location.origin}/{f.slug || '…'}</p>
          <p className="text-xs text-muted">{t('admin.new.slug_help')}</p>
        </div>
        <div>
          <span className="label">{t('admin.new.template')}</span>
          <select className="input" value={f.template} onChange={(e) => setF({ ...f, template: e.target.value })}>
            <option value="course">{t('admin.new.template_course')}</option>
            <option value="gift">{t('admin.new.template_gift')}</option>
            <option value="blank">{t('admin.new.template_blank')}</option>
          </select>
        </div>
        <div>
          <span className="label">{t('admin.new.langs')}</span>
          <div className="flex gap-4">{LANGS.map((l) => <Toggle key={l} label={t(`langs.${l}`)} checked={f.langs.includes(l)} onChange={(on) => toggleLang(l, on)} />)}</div>
        </div>
        {create.isError && <p className="text-sm text-red-700">{t(create.error.key)}</p>}
        <button className="btn-primary w-full" disabled={create.isPending || !f.langs.length}>{t('admin.new.create')}</button>
      </form>
    </div>
  )
}

export default function Dashboard() {
  const { t } = useTranslation()
  const { data: pages, isLoading } = usePages()
  const dup = useDuplicatePage()
  const del = useDeletePage()
  const [open, setOpen] = useState(false)

  const remove = (p) => { if (confirm(t('admin.pages.confirm_delete', { name: p.name }))) del.mutate(p.id) }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('admin.pages.title')}</h1>
        <button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> {t('admin.pages.new')}</button>
      </div>
      {isLoading && <p className="text-muted">{t('common.loading')}</p>}
      {pages?.length === 0 && <p className="card p-10 text-center text-muted">{t('admin.pages.empty')}</p>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pages?.map((p) => {
          const conv = p.stats.view ? ((p.stats.lead / p.stats.view) * 100).toFixed(1) : '0'
          return (
            <div key={p.id} className="card flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate font-bold">{p.name}</h2>
                  <a href={`/${p.slug}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm text-brand" dir="ltr">/{p.slug} <ExternalLink size={12} /></a>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${p.published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {p.published ? t('admin.pages.published') : t('admin.pages.draft')}
                </span>
              </div>
              <div className="mt-1 text-xs text-muted">{p.langs.map((l) => t(`langs.${l}`)).join(' · ')}</div>
              <dl className="my-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-[#faf8f9] p-2"><dt className="flex items-center justify-center gap-1 text-xs text-muted"><Eye size={12} /> {t('stats.view')}</dt><dd className="text-lg font-bold tabular-nums">{p.stats.view}</dd></div>
                <div className="rounded-lg bg-[#faf8f9] p-2"><dt className="flex items-center justify-center gap-1 text-xs text-muted"><UserPlus size={12} /> {t('stats.lead')}</dt><dd className="text-lg font-bold tabular-nums">{p.stats.lead}</dd></div>
                <div className="rounded-lg bg-[#faf8f9] p-2"><dt className="text-xs text-muted">{t('stats.conversion')}</dt><dd className="text-lg font-bold tabular-nums">{conv}%</dd></div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-2">
                <Link to={`/admin/pages/${p.id}`} className="btn-primary flex-1"><Pencil size={14} /> {t('common.edit')}</Link>
                <button className="btn-ghost" onClick={() => dup.mutate(p.id)} title={t('admin.pages.duplicate')} aria-label={t('admin.pages.duplicate')}><Copy size={14} /></button>
                <button className="btn-danger" onClick={() => remove(p)} title={t('common.delete')} aria-label={t('common.delete')}><Trash2 size={14} /></button>
              </div>
            </div>
          )
        })}
      </div>
      {open && <NewPageDialog onClose={() => setOpen(false)} />}
    </div>
  )
}
