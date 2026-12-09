// Fails if translation files don't share the same keys, or if code uses a key missing from Arabic.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, `${p}${k}.`) : [`${p}${k}`]))
const langs = readdirSync(join(root, 'public/locales'))
const keys = Object.fromEntries(langs.map((l) => [l, new Set(flat(JSON.parse(readFileSync(join(root, 'public/locales', l, 'translation.json'), 'utf8'))))]))
let bad = 0
for (const l of langs) for (const m of langs) for (const k of keys[l]) if (!keys[m].has(k)) { console.error(`missing in ${m}: ${k}`); bad++ }

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))
for (const f of walk(join(root, 'src')).filter((f) => f.endsWith('.jsx') || f.endsWith('.js'))) {
  for (const [, k] of readFileSync(f, 'utf8').matchAll(/\bt\(\s*'([a-z_]+\.[a-z_.]+)'/g)) {
    if (!keys.ar.has(k)) { console.error(`used but undefined: ${k} (${f.replace(root, '')})`); bad++ }
  }
}
// backend error/message keys
for (const k of ['errors.unauthorized', 'errors.not_found', 'errors.generic', 'errors.validation', 'errors.slug_taken', 'errors.bad_password', 'errors.form_closed', 'errors.bad_file_type', 'errors.file_too_big', 'errors.network', 'errors.email_required', 'errors.phone_required'])
  if (!keys.ar.has(k)) { console.error(`backend key missing: ${k}`); bad++ }
console.log(bad ? `${bad} problem(s)` : `locales OK (${langs.join(', ')}, ${keys.ar.size} keys)`)
process.exit(bad ? 1 : 0)
