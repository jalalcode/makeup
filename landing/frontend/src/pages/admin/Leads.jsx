import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Download, MessageCircle, Trash2 } from 'lucide-react'
import { downloadLeadsCsv, useDeleteLead, useLeads, usePages, useUpdateLead } from '../../hooks/useAdmin'

const STATUSES = ['new', 'contacted', 'paid', 'cancelled']
const STATUS_STYLE = { new: 'bg-sky-50', contacted: 'bg-amber-50', paid: 'bg-emerald-50', cancelled: 'bg-gray-100' }

export default function Leads() {
  const { t, i18n } = useTranslation()
  const [pageId, setPageId] = useState('')
  const { data: pages } = usePages()
  const { data: leads, isLoading } = useLeads(pageId)
  const update = useUpdateLead()
  const del = useDeleteLead()
  const fmt = new Intl.DateTimeFormat(i18n.resolvedLanguage, { dateStyle: 'medium', timeStyle: 'short' })

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="me-auto text-2xl font-bold">{t('admin.leads.title')}</h1>
        <select className="input w-auto" value={pageId} onChange={(e) => setPageId(e.target.value)} aria-label={t('admin.leads.filter')}>
          <option value="">{t('admin.leads.all_pages')}</option>
          {pages?.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <button className="btn-ghost" onClick={() => downloadLeadsCsv(pageId)}><Download size={16} /> CSV</button>
      </div>
      {isLoading && <p className="text-muted">{t('common.loading')}</p>}
      {leads?.length === 0 && <p className="card p-10 text-center text-muted">{t('admin.leads.empty')}</p>}
      {leads?.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-black/5 text-start text-xs text-muted">
              <tr>
                {['date', 'name', 'phone', 'city', 'email', 'page', 'lang', 'status', ''].map((k) => <th key={k} className="p-3 text-start font-semibold">{k && t(`admin.leads.col.${k}`)}</th>)}
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-b border-black/5 last:border-0">
                  <td className="whitespace-nowrap p-3 text-muted">{fmt.format(new Date(l.created_at))}</td>
                  <td className="p-3 font-semibold">{l.name}</td>
                  <td className="whitespace-nowrap p-3" dir="ltr">
                    <a className="inline-flex items-center gap-1 text-brand" href={`https://wa.me/${l.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={14} /> {l.phone}</a>
                  </td>
                  <td className="p-3">{l.city}</td>
                  <td className="p-3" dir="ltr">{l.email}</td>
                  <td className="p-3 text-muted" dir="ltr">/{l.page_slug}</td>
                  <td className="p-3 uppercase text-muted">{l.lang}</td>
                  <td className="p-3">
                    <select className={`input w-auto py-1 ${STATUS_STYLE[l.status]}`} value={l.status} onChange={(e) => update.mutate({ id: l.id, status: e.target.value })} aria-label={t('admin.leads.col.status')}>
                      {STATUSES.map((s) => <option key={s} value={s}>{t(`admin.leads.status.${s}`)}</option>)}
                    </select>
                  </td>
                  <td className="p-3">
                    <button className="rounded p-1.5 text-red-600 hover:bg-red-50" aria-label={t('common.delete')}
                      onClick={() => confirm(t('admin.leads.confirm_delete')) && del.mutate(l.id)}><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
