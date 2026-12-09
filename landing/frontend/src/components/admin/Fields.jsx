import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowDown, ArrowUp, FileText, ImagePlus, Plus, Trash2 } from 'lucide-react'
import { uploadImage } from '../../hooks/useAdmin'
import { assetUrl } from '../../api/client'

export function Text({ label, value, onChange, multiline, dir, ...rest }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="label">{label}</span>
      <Tag className="input" rows={multiline ? 3 : undefined} dir={dir} value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} />
    </label>
  )
}

export function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
      <input type="checkbox" className="h-4 w-4 accent-[var(--brand)]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

/** Generic list editor: items can be strings or objects; `renderItem(item, setItem)` draws one row. */
export function ListEditor({ items, onChange, empty, renderItem }) {
  const { t } = useTranslation()
  const move = (i, d) => {
    const next = [...items]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    onChange(next)
  }
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2 rounded-xl border border-black/5 bg-[#faf8f9] p-2">
          <div className="flex-1 space-y-2">{renderItem(item, (v) => onChange(items.map((x, j) => (j === i ? v : x))))}</div>
          <div className="flex flex-col gap-1">
            <button type="button" className="rounded p-1 hover:bg-black/5 disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label={t('common.up')}><ArrowUp size={14} /></button>
            <button type="button" className="rounded p-1 hover:bg-black/5 disabled:opacity-30" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label={t('common.down')}><ArrowDown size={14} /></button>
            <button type="button" className="rounded p-1 text-red-600 hover:bg-red-50" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label={t('common.delete')}><Trash2 size={14} /></button>
          </div>
        </div>
      ))}
      <button type="button" className="btn-ghost w-full border-dashed" onClick={() => onChange([...items, structuredClone(empty)])}><Plus size={16} /> {t('common.add')}</button>
    </div>
  )
}

export function ImageField({ label, value, onChange, kind = 'image' }) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const pick = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setError(null)
    try {
      onChange((await uploadImage(file)).url)
    } catch (err) {
      setError(err.key)
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex items-center gap-3">
        {kind === 'pdf' ? (
          <a href={value ? assetUrl(value) : undefined} target="_blank" rel="noreferrer" className={`grid h-16 w-16 place-items-center rounded-lg ${value ? 'bg-brand-soft text-brand' : 'bg-black/5 text-muted'}`} title={value}><FileText size={22} /></a>
        ) : value ? <img src={assetUrl(value)} alt="" className="h-16 w-16 rounded-lg object-cover" /> : <div className="grid h-16 w-16 place-items-center rounded-lg bg-black/5 text-muted"><ImagePlus size={20} /></div>}
        <label className="btn-ghost">
          {busy ? t('common.uploading') : t(kind === 'pdf' ? 'common.choose_file' : 'common.choose_image')}
          <input type="file" accept={kind === 'pdf' ? 'application/pdf' : 'image/png,image/jpeg,image/webp,image/gif'} className="hidden" onChange={pick} disabled={busy} />
        </label>
        {value && <button type="button" className="btn-danger" onClick={() => onChange('')}>{t('common.remove')}</button>}
      </div>
      {kind === 'pdf' && value && <p className="mt-1 truncate text-xs text-muted" dir="ltr">{value}</p>}
      {error && <p className="mt-1 text-sm text-red-700">{t(error)}</p>}
    </div>
  )
}
