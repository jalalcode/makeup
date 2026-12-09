import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowDown, ArrowUp, ChevronDown, ExternalLink, Eye, EyeOff, Save } from 'lucide-react'
import { usePage, useSavePage } from '../../hooks/useAdmin'
import { ImageField, ListEditor, Text, Toggle } from '../../components/admin/Fields'
import StatsPanel from '../../components/admin/StatsPanel'
import LandingPage from '../../components/landing/LandingPage'
import { dirOf, LANGS } from '../../i18n'

const set = (obj, path, value) => {
  const next = structuredClone(obj)
  const keys = path.split('.')
  let o = next
  keys.slice(0, -1).forEach((k) => (o = o[k]))
  o[keys.at(-1)] = value
  return next
}

// datetime-local wants "YYYY-MM-DDTHH:mm" in local time
const toLocalInput = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16)
}

function Accordion({ title, children, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className="card">
      <button type="button" className="flex w-full items-center justify-between p-4 font-bold" onClick={() => setOpen(!open)} aria-expanded={open}>
        {title}<ChevronDown size={18} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="space-y-3 border-t border-black/5 p-4">{children}</div>}
    </div>
  )
}

function ContentEditor({ c, onChange, order, lang, settings }) {
  const { t } = useTranslation()
  const f = (path) => ({ value: path.split('.').reduce((o, k) => o[k], c), onChange: (v) => onChange(set(c, path, v)), dir: dirOf(lang) })
  const L = (k) => t(`admin.fields.${k}`)
  const blocks = {
    hero: <><Text label={L('badge')} {...f('hero.badge')} /><Text label={L('headline')} {...f('hero.headline')} /><Text label={L('subheadline')} multiline {...f('hero.subheadline')} /><Text label={L('cta_label')} {...f('hero.cta_label')} /></>,
    video: <><Text label={t('admin.editor.video_url')} {...f('video.url')} dir="ltr" placeholder="https://youtu.be/…" /><p className="text-xs text-muted">{t('admin.editor.video_hint')}</p><Text label={L('title')} {...f('video.title')} /><Text label={L('text')} {...f('video.text')} /></>,
    learn: <><Text label={L('title')} {...f('learn.title')} />
      <ListEditor items={c.learn.items} empty="" onChange={(v) => onChange(set(c, 'learn.items', v))}
        renderItem={(item, setItem) => <input className="input" dir={dirOf(lang)} value={item} onChange={(e) => setItem(e.target.value)} />} /></>,
    units: <><Text label={L('title')} {...f('units.title')} />
      <ListEditor items={c.units.items} empty={{ title: '', text: '' }} onChange={(v) => onChange(set(c, 'units.items', v))}
        renderItem={(u, setU) => <><input className="input font-semibold" dir={dirOf(lang)} placeholder={L('title')} value={u.title} onChange={(e) => setU({ ...u, title: e.target.value })} />
          <textarea className="input" rows={2} dir={dirOf(lang)} placeholder={L('text')} value={u.text} onChange={(e) => setU({ ...u, text: e.target.value })} /></>} /></>,
    countdown: <><Text label={L('title')} {...f('countdown.title')} /><p className="text-xs text-muted">{t('admin.editor.countdown_hint')}</p></>,
    pricing: <><Text label={L('title')} {...f('pricing.title')} />
      <div className="grid grid-cols-3 gap-2"><Text label={L('price')} {...f('pricing.price')} /><Text label={L('old_price')} {...f('pricing.old_price')} /><Text label={L('currency')} {...f('pricing.currency')} /></div>
      <span className="label">{L('features')}</span>
      <ListEditor items={c.pricing.features} empty="" onChange={(v) => onChange(set(c, 'pricing.features', v))}
        renderItem={(item, setItem) => <input className="input" dir={dirOf(lang)} value={item} onChange={(e) => setItem(e.target.value)} />} />
      <Text label={L('note')} {...f('pricing.note')} /><Text label={L('cta_label')} {...f('pricing.cta_label')} /></>,
    testimonials: <><Text label={L('title')} {...f('testimonials.title')} />
      <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-900">{t('admin.editor.testimonials_hint')}</p>
      <ListEditor items={c.testimonials.items} empty={{ name: '', city: '', text: '' }} onChange={(v) => onChange(set(c, 'testimonials.items', v))}
        renderItem={(x, setX) => <><div className="grid grid-cols-2 gap-2"><input className="input" dir={dirOf(lang)} placeholder={L('name')} value={x.name} onChange={(e) => setX({ ...x, name: e.target.value })} />
          <input className="input" dir={dirOf(lang)} placeholder={L('city')} value={x.city} onChange={(e) => setX({ ...x, city: e.target.value })} /></div>
          <textarea className="input" rows={2} dir={dirOf(lang)} placeholder={L('text')} value={x.text} onChange={(e) => setX({ ...x, text: e.target.value })} /></>} /></>,
    faq: <><Text label={L('title')} {...f('faq.title')} />
      <ListEditor items={c.faq.items} empty={{ q: '', a: '' }} onChange={(v) => onChange(set(c, 'faq.items', v))}
        renderItem={(x, setX) => <><input className="input font-semibold" dir={dirOf(lang)} placeholder={L('question')} value={x.q} onChange={(e) => setX({ ...x, q: e.target.value })} />
          <textarea className="input" rows={2} dir={dirOf(lang)} placeholder={L('answer')} value={x.a} onChange={(e) => setX({ ...x, a: e.target.value })} /></>} /></>,
    form: <><Text label={L('title')} {...f('form.title')} /><Text label={L('text')} multiline {...f('form.text')} />
      {settings.form_mode === 'gift' && (
        <div className="rounded-xl bg-brand-soft p-3">
          <ImageField kind="pdf" label={t('admin.editor.gift_file')} value={c.gift_file} onChange={(v) => onChange(set(c, 'gift_file', v))} />
          <p className="mt-2 text-xs text-muted">{t('admin.editor.gift_hint')}</p>
        </div>
      )}</>,
  }
  return (
    <div className="space-y-3">
      {order.map((s, i) => <Accordion key={s.key} defaultOpen={i === 0} title={<span className={s.enabled ? '' : 'text-muted line-through'}>{t(`sections.${s.key}`)}</span>}>{blocks[s.key]}</Accordion>)}
      <Accordion title={t('admin.editor.extra')}>
        <Text label={L('whatsapp_message')} multiline {...f('whatsapp_message')} />
        <Text label={L('seo_title')} {...f('seo.title')} />
        <Text label={L('seo_description')} multiline {...f('seo.description')} />
      </Accordion>
    </div>
  )
}

function SectionsEditor({ sections, onChange }) {
  const { t } = useTranslation()
  const move = (i, d) => { const n = [...sections];[n[i], n[i + d]] = [n[i + d], n[i]]; onChange(n) }
  return (
    <div className="card divide-y divide-black/5">
      {sections.map((s, i) => (
        <div key={s.key} className="flex items-center gap-3 p-3">
          <Toggle label={t(`sections.${s.key}`)} checked={s.enabled} onChange={(on) => onChange(sections.map((x, j) => (j === i ? { ...x, enabled: on } : x)))} />
          <div className="ms-auto flex gap-1">
            <button className="rounded p-1.5 hover:bg-black/5 disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label={t('common.up')}><ArrowUp size={16} /></button>
            <button className="rounded p-1.5 hover:bg-black/5 disabled:opacity-30" disabled={i === sections.length - 1} onClick={() => move(i, 1)} aria-label={t('common.down')}><ArrowDown size={16} /></button>
          </div>
        </div>
      ))}
      <p className="p-3 text-xs text-muted">{t('admin.editor.sections_hint')}</p>
    </div>
  )
}

function SettingsEditor({ d, setD }) {
  const { t } = useTranslation()
  const s = d.settings
  const setS = (k, v) => setD({ ...d, settings: { ...s, [k]: v } })
  const toggleLang = (l, on) => {
    const langs = on ? LANGS.filter((x) => x === l || d.langs.includes(x)) : d.langs.filter((x) => x !== l)
    if (!langs.length) return
    const content = { ...d.content }
    if (on && !content[l]) content[l] = structuredClone(content[d.default_lang]) // start from the default language, then translate
    setD({ ...d, langs, content, default_lang: langs.includes(d.default_lang) ? d.default_lang : langs[0] })
  }
  return (
    <div className="space-y-4">
      <div className="card space-y-3 p-4">
        <h3 className="font-bold">{t('admin.editor.general')}</h3>
        <Text label={t('admin.new.name')} value={d.name} onChange={(v) => setD({ ...d, name: v })} />
        <Text label={t('admin.new.slug')} dir="ltr" value={d.slug} onChange={(v) => setD({ ...d, slug: v.toLowerCase() })} />
        <Toggle label={t('admin.editor.published')} checked={d.published} onChange={(v) => setD({ ...d, published: v })} />
        <div>
          <span className="label">{t('admin.new.langs')}</span>
          <div className="flex gap-4">{LANGS.map((l) => <Toggle key={l} label={t(`langs.${l}`)} checked={d.langs.includes(l)} onChange={(on) => toggleLang(l, on)} />)}</div>
        </div>
        <label className="block"><span className="label">{t('admin.editor.default_lang')}</span>
          <select className="input" value={d.default_lang} onChange={(e) => setD({ ...d, default_lang: e.target.value })}>
            {d.langs.map((l) => <option key={l} value={l}>{t(`langs.${l}`)}</option>)}
          </select>
        </label>
      </div>
      <div className="card space-y-3 p-4">
        <h3 className="font-bold">{t('admin.editor.look')}</h3>
        <label className="flex items-center gap-3"><input type="color" value={s.primary_color} onChange={(e) => setS('primary_color', e.target.value)} className="h-10 w-14 rounded" /><span className="text-sm font-semibold">{t('admin.editor.color')}</span></label>
        <ImageField label={t('admin.editor.hero_image')} value={s.hero_image} onChange={(v) => setS('hero_image', v)} />
        <label className="block"><span className="label">{t('admin.editor.countdown_end')}</span>
          <input type="datetime-local" className="input" value={toLocalInput(s.countdown_end)} onChange={(e) => setS('countdown_end', e.target.value ? new Date(e.target.value).toISOString() : null)} />
        </label>
      </div>
      <div className="card space-y-3 p-4">
        <h3 className="font-bold">{t('admin.editor.cta')}</h3>
        <Toggle label={t('admin.editor.form_enabled')} checked={s.form_enabled} onChange={(v) => setS('form_enabled', v)} />
        <label className="block"><span className="label">{t('admin.editor.form_mode')}</span>
          <select className="input" value={s.form_mode} onChange={(e) => setS('form_mode', e.target.value)}>
            <option value="signup">{t('admin.editor.form_mode_signup')}</option>
            <option value="gift">{t('admin.editor.form_mode_gift')}</option>
          </select>
        </label>
        {s.form_mode === 'gift' && <p className="rounded-lg bg-brand-soft p-2 text-xs">{t('admin.editor.gift_where')}</p>}
        <Text label={t('admin.editor.whatsapp_number')} dir="ltr" placeholder="2126XXXXXXXX" value={s.whatsapp_number} onChange={(v) => setS('whatsapp_number', v)} />
        <Text label={t('admin.editor.payment_url')} dir="ltr" placeholder="https://…" value={s.payment_url} onChange={(v) => setS('payment_url', v)} />
        <p className="text-xs text-muted">{t('admin.editor.cta_hint')}</p>
      </div>
    </div>
  )
}

export default function PageEditor() {
  const { id } = useParams()
  const { t } = useTranslation()
  const { data: page, isLoading, isError } = usePage(id)
  const save = useSavePage(id)
  const [d, setD] = useState(null)
  const [tab, setTab] = useState('content')
  const [lang, setLang] = useState(null)
  const [preview, setPreview] = useState(true)

  useEffect(() => { if (page) { setD(structuredClone(page)); setLang((l) => (l && page.langs.includes(l) ? l : page.default_lang)) } }, [page])
  const dirty = d && page && JSON.stringify(d) !== JSON.stringify(page)
  useEffect(() => {
    if (!dirty) return
    const h = (e) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  if (isLoading) return <p className="text-muted">{t('common.loading')}</p>
  if (isError || !d) return <p className="text-red-700">{t('errors.not_found')}</p>
  const curLang = d.langs.includes(lang) ? lang : d.default_lang

  const submit = () => save.mutate({ name: d.name, slug: d.slug, published: d.published, default_lang: d.default_lang, langs: d.langs, settings: d.settings, content: Object.fromEntries(d.langs.map((l) => [l, d.content[l]])) })
  const tabs = ['content', 'sections', 'settings', 'stats']

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link to="/admin" className="btn-ghost" aria-label={t('common.back')}><ArrowLeft size={16} className="rtl:rotate-180" /></Link>
        <h1 className="text-xl font-bold">{d.name}</h1>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${d.published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{d.published ? t('admin.pages.published') : t('admin.pages.draft')}</span>
        <div className="ms-auto flex flex-wrap items-center gap-2">
          {save.isError && <span className="text-sm text-red-700">{t(save.error.key)}{save.error.data?.fields ? `: ${save.error.data.fields.join(', ')}` : ''}</span>}
          {save.isSuccess && !dirty && <span className="text-sm text-emerald-700">{t('admin.editor.saved')}</span>}
          <a className="btn-ghost" href={`/${page.slug}?lang=${curLang}`} target="_blank" rel="noreferrer"><ExternalLink size={16} /> {t('admin.editor.open')}</a>
          <button className="btn-ghost hidden xl:inline-flex" onClick={() => setPreview(!preview)}>{preview ? <EyeOff size={16} /> : <Eye size={16} />} {t('admin.editor.preview')}</button>
          <button className="btn-primary" onClick={submit} disabled={!dirty || save.isPending}><Save size={16} /> {save.isPending ? t('common.saving') : t('common.save')}</button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-sm">
        {tabs.map((k) => <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === k ? 'bg-brand text-white' : 'text-muted hover:bg-black/5'}`}>{t(`admin.editor.tabs.${k}`)}</button>)}
      </div>

      <div className={`grid gap-6 ${preview && tab !== 'stats' ? 'xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' : ''}`}>
        <div className="min-w-0">
          {tab === 'content' && (
            <>
              <div className="mb-3 flex gap-2">
                {d.langs.map((l) => <button key={l} onClick={() => setLang(l)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${curLang === l ? 'bg-ink text-white' : 'bg-white'}`}>{t(`langs.${l}`)}</button>)}
              </div>
              <ContentEditor key={curLang} lang={curLang} c={d.content[curLang]} order={d.settings.sections} settings={d.settings}
                onChange={(c) => setD({ ...d, content: { ...d.content, [curLang]: c } })} />
            </>
          )}
          {tab === 'sections' && <SectionsEditor sections={d.settings.sections} onChange={(v) => setD({ ...d, settings: { ...d.settings, sections: v } })} />}
          {tab === 'settings' && <SettingsEditor d={d} setD={setD} />}
          {tab === 'stats' && <StatsPanel pageId={id} />}
        </div>
        {preview && tab !== 'stats' && (
          <div className="hidden xl:block">
            <div className="sticky top-20 h-[calc(100vh-6rem)] overflow-auto rounded-2xl border border-black/10 shadow-inner">
              <LandingPage page={d} lang={curLang} onLang={setLang} preview />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
