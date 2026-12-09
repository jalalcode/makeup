export function youtubeId(url) {
  const m = (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/)
  return m ? m[1] : null
}

export const waLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text || '')}`

/** Sections that are switched on AND have something to show. */
export function visibleSections(page, c) {
  const s = page.settings
  const has = {
    hero: true,
    video: !!c.video.url,
    learn: c.learn.items.length > 0,
    units: c.units.items.length > 0,
    countdown: !!s.countdown_end && new Date(s.countdown_end) > new Date(),
    pricing: !!c.pricing.price,
    testimonials: c.testimonials.items.length > 0,
    faq: c.faq.items.length > 0,
    form: s.form_enabled,
  }
  return s.sections.filter((x) => x.enabled && has[x.key]).map((x) => x.key)
}
