import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe, MessageCircle } from 'lucide-react'
import { track } from '../../hooks/usePublic'
import { Countdown, Faq, Hero, Learn, Pricing, Testimonials, Units, Video } from './Sections'
import LeadForm from './LeadForm'
import { visibleSections, waLink } from './util'
import { dirOf } from '../../i18n'

const LANG_NAMES = { ar: 'العربية', fr: 'Français', en: 'English' }

/**
 * Renders one landing page in one language. Used by the public route and by the
 * live preview in the admin editor (preview=true: no tracking, form disabled).
 */
export default function LandingPage({ page, lang, onLang, preview = false }) {
  const { t } = useTranslation('translation', { lng: lang })
  const c = page.content[lang]
  const s = page.settings
  const sections = visibleSections(page, c)

  useEffect(() => {
    if (!preview) {
      document.title = c.seo.title || c.hero.headline || page.name
      document.querySelector('meta[name=description]')?.remove()
      if (c.seo.description) {
        const m = Object.assign(document.createElement('meta'), { name: 'description', content: c.seo.description })
        document.head.appendChild(m)
      }
    }
  }, [preview, c, page.name])

  const openWhatsapp = () => {
    if (!preview) track(page.slug, 'whatsapp', lang)
    window.open(waLink(s.whatsapp_number, c.whatsapp_message), '_blank', 'noopener')
  }
  const openPay = () => {
    if (!preview) track(page.slug, 'pay', lang)
    window.open(s.payment_url, '_blank', 'noopener')
  }
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  // main call to action: form if on, else payment link, else WhatsApp
  const primaryCta = () => {
    if (sections.includes('form')) scrollTo('form')
    else if (s.payment_url) openPay()
    else if (s.whatsapp_number) openWhatsapp()
    else if (sections.includes('pricing')) scrollTo('pricing')
  }
  const pricingCta = () => (s.payment_url ? openPay() : primaryCta())

  const render = {
    hero: () => <Hero c={c.hero} s={s} onCta={primaryCta} />,
    video: () => <Video c={c.video} s={s} />,
    learn: () => <Learn c={c.learn} />,
    units: () => <Units c={c.units} t={t} />,
    countdown: () => <Countdown c={c.countdown} s={s} t={t} />,
    pricing: () => <Pricing c={c.pricing} onCta={pricingCta} />,
    testimonials: () => <Testimonials c={c.testimonials} />,
    faq: () => <Faq c={c.faq} />,
    form: () => <LeadForm c={c.form} s={s} slug={page.slug} lang={lang} t={t} preview={preview} onWhatsapp={openWhatsapp} onPay={openPay} />,
  }

  return (
    <div dir={dirOf(lang)} lang={lang} style={{ '--brand': s.primary_color }} className="relative min-h-full bg-cream">
      {page.langs.length > 1 && (
        <nav className="absolute end-4 top-4 z-10 flex items-center gap-1 rounded-full bg-white/90 p-1 text-sm shadow">
          <Globe size={16} className="mx-2 text-muted" />
          {page.langs.map((l) => (
            <button key={l} onClick={() => onLang(l)}
              className={`rounded-full px-3 py-1 font-semibold ${l === lang ? 'bg-brand text-white' : 'text-muted hover:text-ink'}`}>
              {LANG_NAMES[l]}
            </button>
          ))}
        </nav>
      )}
      {sections.map((key) => <div key={key}>{render[key]()}</div>)}
      <footer className="px-4 py-8 text-center text-sm text-muted">© {new Date().getFullYear()} · {c.hero.headline}</footer>
      {s.whatsapp_number && (
        <button onClick={openWhatsapp} aria-label={t('landing.whatsapp')}
          className={`${preview ? 'absolute' : 'fixed'} bottom-5 end-5 z-20 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105`}>
          <MessageCircle size={28} />
        </button>
      )}
    </div>
  )
}
