import { useState } from 'react'
import { CheckCircle2, CreditCard, Download, MessageCircle } from 'lucide-react'
import { track, useSubmitLead } from '../../hooks/usePublic'
import { assetUrl } from '../../api/client'
import { Wrap, H2 } from './Sections'

export default function LeadForm({ c, s, slug, lang, t, preview, onWhatsapp, onPay }) {
  const submit = useSubmitLead(slug)
  const [f, setF] = useState({ name: '', phone: '', email: '', city: '', website: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const gift = s.form_mode === 'gift'
  const download = submit.data?.download_url

  const send = (e) => {
    e.preventDefault()
    if (preview) return
    submit.mutate({ ...f, lang })
  }

  return (
    <Wrap id="form" className="bg-blush">
      <div className="card mx-auto max-w-lg p-7 sm:p-9">
        <H2>{c.title || t(gift ? 'landing.gift.title' : 'landing.form.title')}</H2>
        {submit.isSuccess ? (
          <div className="text-center">
            <CheckCircle2 size={56} className="mx-auto text-brand" />
            <p className="mt-4 text-lg font-semibold">{t(gift ? 'landing.gift.success' : 'landing.form.success')}</p>
            <div className="mt-6 flex flex-col gap-3">
              {download && (
                <a href={assetUrl(download)} target="_blank" rel="noopener" download className="btn-primary py-4 text-base"
                  onClick={() => track(slug, 'download', lang)}>
                  <Download size={20} /> {t('landing.gift.download')}
                </a>
              )}
              {s.payment_url && <button onClick={onPay} className={`${download ? 'btn-ghost' : 'btn-primary'} py-3`}><CreditCard size={18} /> {t('landing.pay')}</button>}
              {s.whatsapp_number && <button onClick={onWhatsapp} className="btn-ghost py-3"><MessageCircle size={18} /> {t('landing.whatsapp')}</button>}
            </div>
          </div>
        ) : (
          <form onSubmit={send} className="space-y-4">
            {c.text && <p className="-mt-4 mb-2 text-center text-muted">{c.text}</p>}
            <div>
              <label className="label" htmlFor="lf-name">{t('landing.form.name')} *</label>
              <input id="lf-name" className="input py-3" required minLength={2} maxLength={100} value={f.name} onChange={set('name')} autoComplete="name" />
            </div>
            {gift ? (
              <div>
                <label className="label" htmlFor="lf-email">{t('landing.form.email')} *</label>
                <input id="lf-email" className="input py-3" required type="email" dir="ltr" maxLength={120} value={f.email} onChange={set('email')} autoComplete="email" />
              </div>
            ) : (
            <>
            <div>
              <label className="label" htmlFor="lf-phone">{t('landing.form.phone')} *</label>
              <input id="lf-phone" className="input py-3" required type="tel" dir="ltr" pattern="\+?[0-9 \(\)\-]{6,30}" value={f.phone} onChange={set('phone')} autoComplete="tel" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="lf-city">{t('landing.form.city')}</label>
                <input id="lf-city" className="input py-3" maxLength={80} value={f.city} onChange={set('city')} />
              </div>
              <div>
                <label className="label" htmlFor="lf-email">{t('landing.form.email')}</label>
                <input id="lf-email" className="input py-3" type="email" dir="ltr" value={f.email} onChange={set('email')} autoComplete="email" />
              </div>
            </div>
            </>
            )}
            {/* honeypot, hidden from humans */}
            <input className="hidden" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
            {submit.isError && <p className="text-sm text-red-700">{t(submit.error.key)}</p>}
            <button className="btn-primary w-full py-4 text-base" disabled={submit.isPending || preview}>
              {submit.isPending ? t('common.sending') : t(gift ? 'landing.gift.submit' : 'landing.form.submit')}
            </button>
            {gift && <p className="text-center text-xs text-muted">{t('landing.gift.privacy')}</p>}
            {preview && <p className="text-center text-xs text-muted">{t('admin.editor.preview_form_off')}</p>}
          </form>
        )}
      </div>
    </Wrap>
  )
}
