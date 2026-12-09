import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStats } from '../../hooks/useAdmin'

/** Stat tiles + one-series daily bar chart (visits), with leads shown in the tooltip and table. */
export default function StatsPanel({ pageId }) {
  const { t, i18n } = useTranslation()
  const [days, setDays] = useState(30)
  const [hover, setHover] = useState(null)
  const [table, setTable] = useState(false)
  const { data, isLoading } = useStats(pageId, days)
  if (isLoading || !data) return <p className="text-muted">{t('common.loading')}</p>

  const tot = { view: 0, lead: 0, whatsapp: 0, pay: 0, download: 0, ...data.totals }
  const conv = tot.view ? ((tot.lead / tot.view) * 100).toFixed(1) : '0'
  const max = Math.max(1, ...data.daily.map((d) => d.view))
  const fmtDay = new Intl.DateTimeFormat(i18n.resolvedLanguage, { day: 'numeric', month: 'short' })
  const W = 720, H = 200, gap = 2, bw = W / data.daily.length

  const tiles = [
    ['view', tot.view], ['lead', tot.lead], ['conversion', `${conv}%`], ['download', tot.download], ['whatsapp', tot.whatsapp], ['pay', tot.pay],
  ]
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {tiles.map(([k, v]) => (
          <div key={k} className="card p-4">
            <div className="text-xs font-semibold text-muted">{t(`stats.${k}`)}</div>
            <div className="mt-1 text-2xl font-bold tabular-nums">{v}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">{t('stats.all_time')}</p>

      <div className="card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h3 className="me-auto font-bold">{t('stats.daily_views')}</h3>
          {[7, 30, 90].map((d) => (
            <button key={d} onClick={() => setDays(d)} className={`rounded-lg px-3 py-1 text-sm font-semibold ${days === d ? 'bg-brand text-white' : 'bg-black/5'}`}>
              {t('stats.days', { n: d })}
            </button>
          ))}
          <button className="btn-ghost py-1" onClick={() => setTable(!table)}>{table ? t('stats.chart') : t('stats.table')}</button>
        </div>
        {table ? (
          <div className="max-h-72 overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted"><tr>{['day', 'view', 'lead', 'download', 'whatsapp', 'pay'].map((k) => <th key={k} className="p-2 text-start">{t(`stats.${k}`)}</th>)}</tr></thead>
              <tbody>{[...data.daily].reverse().map((d) => (
                <tr key={d.day} className="border-t border-black/5 tabular-nums"><td className="p-2">{fmtDay.format(new Date(d.day))}</td><td className="p-2">{d.view}</td><td className="p-2">{d.lead}</td><td className="p-2">{d.download}</td><td className="p-2">{d.whatsapp}</td><td className="p-2">{d.pay}</td></tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="relative" dir="ltr">
            <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full" role="img" aria-label={t('stats.daily_views')} onMouseLeave={() => setHover(null)}>
              {[0.5, 1].map((f) => (
                <g key={f}>
                  <line x1="0" x2={W} y1={H - H * f} y2={H - H * f} stroke="currentColor" className="text-black/10" strokeDasharray="3 4" />
                  <text x="2" y={H - H * f - 4} fontSize="10" className="fill-[#6f5d67]">{Math.round(max * f)}</text>
                </g>
              ))}
              <line x1="0" x2={W} y1={H} y2={H} className="stroke-black/20" />
              {data.daily.map((d, i) => {
                const h = (d.view / max) * (H - 10)
                const x = i * bw + gap / 2
                return (
                  <g key={d.day} onMouseEnter={() => setHover(i)}>
                    <rect x={i * bw} y="0" width={bw} height={H} fill="transparent" />
                    {h > 0 && <path d={`M${x},${H} v${-(h - 4)} q0,-4 4,-4 h${Math.max(0, bw - gap - 8)} q4,0 4,4 v${h - 4} z`} fill="var(--brand)" opacity={hover === null || hover === i ? 1 : 0.45} />}
                  </g>
                )
              })}
              {[0, data.daily.length - 1].map((i) => (
                <text key={i} x={i === 0 ? 0 : W} y={H + 15} fontSize="10" textAnchor={i === 0 ? 'start' : 'end'} className="fill-[#6f5d67]">{fmtDay.format(new Date(data.daily[i].day))}</text>
              ))}
            </svg>
            {hover !== null && (
              <div className="pointer-events-none absolute top-0 rounded-lg bg-ink px-3 py-2 text-xs text-white shadow"
                style={{ left: `${Math.min(80, (hover / data.daily.length) * 100)}%` }}>
                <div className="font-bold">{fmtDay.format(new Date(data.daily[hover].day))}</div>
                <div>{t('stats.view')}: {data.daily[hover].view}</div>
                <div>{t('stats.lead')}: {data.daily[hover].lead}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
