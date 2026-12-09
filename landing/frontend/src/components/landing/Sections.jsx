import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ChevronDown, Quote, Sparkles, Clock } from 'lucide-react'
import { assetUrl } from '../../api/client'
import { youtubeId } from './util'

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.5 } }

export function Wrap({ id, children, className = '' }) {
  return (
    <section id={id} className={`px-4 py-14 sm:py-20 ${className}`}>
      <motion.div {...fade} className="mx-auto max-w-5xl">{children}</motion.div>
    </section>
  )
}

export const H2 = ({ children }) => <h2 className="font-display mb-8 text-center text-3xl sm:text-4xl">{children}</h2>

export function Hero({ c, s, onCta }) {
  return (
    <header className="relative overflow-hidden bg-blush px-4 pb-16 pt-24 sm:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {c.badge && (
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand">
              <Sparkles size={16} /> {c.badge}
            </span>
          )}
          <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{c.headline}</h1>
          {c.subheadline && <p className="mt-5 text-lg leading-relaxed text-muted">{c.subheadline}</p>}
          {c.cta_label && (
            <button onClick={onCta} className="btn-primary mt-8 px-8 py-4 text-base shadow-lg">{c.cta_label}</button>
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
          {s.hero_image ? (
            <img src={assetUrl(s.hero_image)} alt="" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" />
          ) : (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-brand shadow-2xl">
              <div className="absolute -end-10 -top-10 h-64 w-64 rounded-full bg-white/15" />
              <div className="absolute -bottom-16 -start-10 h-72 w-72 rounded-full bg-white/10" />
              <Sparkles className="absolute inset-0 m-auto text-white/70" size={96} strokeWidth={1} />
            </div>
          )}
        </motion.div>
      </div>
    </header>
  )
}

export function Video({ c, s }) {
  const yt = youtubeId(s.video_url)
  return (
    <Wrap id="video">
      {c.title && <H2>{c.title}</H2>}
      <div className="overflow-hidden rounded-3xl bg-black shadow-xl">
        {yt ? (
          <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={c.title || 'video'}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : (
          <video className="aspect-video w-full" src={s.video_url} controls preload="metadata" />
        )}
      </div>
      {c.text && <p className="mt-4 text-center text-muted">{c.text}</p>}
    </Wrap>
  )
}

export function Learn({ c }) {
  return (
    <Wrap id="learn">
      <H2>{c.title}</H2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {c.items.map((item, i) => (
          <li key={i} className="card flex items-start gap-3 p-5">
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><Check size={16} /></span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </Wrap>
  )
}

export function Units({ c, t }) {
  return (
    <Wrap id="units" className="bg-white">
      <H2>{c.title}</H2>
      <ol className="grid gap-4 md:grid-cols-2">
        {c.items.map((u, i) => (
          <li key={i} className="flex gap-4 rounded-2xl border border-black/5 bg-cream p-5">
            <span className="font-display grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-lg text-white">{i + 1}</span>
            <div>
              <div className="text-xs font-semibold uppercase text-brand">{t('landing.unit', { n: i + 1 })}</div>
              <h3 className="mt-1 font-bold">{u.title}</h3>
              {u.text && <p className="mt-1 text-sm leading-relaxed text-muted">{u.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Wrap>
  )
}

function left(end) {
  const ms = Math.max(0, new Date(end) - new Date())
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 }
}

export function Countdown({ c, s, t }) {
  const [v, setV] = useState(() => left(s.countdown_end))
  useEffect(() => {
    const id = setInterval(() => setV(left(s.countdown_end)), 1000)
    return () => clearInterval(id)
  }, [s.countdown_end])
  return (
    <section className="bg-brand px-4 py-10 text-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <p className="flex items-center gap-2 text-xl font-bold"><Clock size={22} /> {c.title}</p>
        <div className="flex gap-3" dir="ltr">
          {['d', 'h', 'm', 's'].map((k) => (
            <div key={k} className="w-16 rounded-xl bg-white/15 py-2 text-center">
              <div className="text-2xl font-bold tabular-nums">{String(v[k]).padStart(2, '0')}</div>
              <div className="text-[11px] opacity-80">{t(`landing.time.${k}`)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Pricing({ c, onCta }) {
  return (
    <Wrap id="pricing">
      <H2>{c.title}</H2>
      <div className="card mx-auto max-w-md border-2 border-brand p-8 text-center shadow-xl">
        <div className="flex items-baseline justify-center gap-3">
          <span className="font-display text-5xl text-brand">{c.price}</span>
          <span className="text-lg font-semibold">{c.currency}</span>
          {c.old_price && <span className="text-lg text-muted line-through">{c.old_price}</span>}
        </div>
        <ul className="my-7 space-y-3 text-start">
          {c.features.map((f, i) => (
            <li key={i} className="flex items-center gap-3"><Check size={18} className="shrink-0 text-brand" /> {f}</li>
          ))}
        </ul>
        {c.cta_label && <button onClick={onCta} className="btn-primary w-full py-4 text-base">{c.cta_label}</button>}
        {c.note && <p className="mt-3 text-sm text-muted">{c.note}</p>}
      </div>
    </Wrap>
  )
}

export function Testimonials({ c }) {
  return (
    <Wrap id="testimonials" className="bg-white">
      <H2>{c.title}</H2>
      <div className="grid gap-5 md:grid-cols-3">
        {c.items.map((x, i) => (
          <figure key={i} className="rounded-2xl bg-cream p-6">
            <Quote className="text-brand" size={28} />
            <blockquote className="mt-3 leading-relaxed">{x.text}</blockquote>
            <figcaption className="mt-4 text-sm font-bold">
              {x.name}{x.city && <span className="font-normal text-muted"> · {x.city}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Wrap>
  )
}

export function Faq({ c }) {
  const [open, setOpen] = useState(0)
  return (
    <Wrap id="faq">
      <H2>{c.title}</H2>
      <div className="mx-auto max-w-3xl space-y-3">
        {c.items.map((x, i) => (
          <div key={i} className="card overflow-hidden">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-start font-bold" aria-expanded={open === i}>
              {x.q}
              <ChevronDown size={20} className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && <p className="px-5 pb-5 leading-relaxed text-muted">{x.a}</p>}
          </div>
        ))}
      </div>
    </Wrap>
  )
}
