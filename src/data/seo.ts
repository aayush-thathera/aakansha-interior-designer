import { articleBySlug, articles, topics, type Part, summary } from './journal'
import { localPages } from './jaipur'
import { projects } from './projects'
import { site } from './site'

export interface Head { title: string; description: string; index: boolean; image: string; schema: object[] }
const url = (p: string) => site.url + (p === '/' ? '/' : p)
const person = { '@type': 'Person', '@id': url('/#aakansha'), name: 'Aakansha', jobTitle: 'Interior designer', url: url('/studio') }
const business = {
  '@type': 'ProfessionalService', '@id': url('/#studio'), name: 'Aakansha Interiors', alternateName: ['AAKANSHA', 'Aakansha Interior', 'Akansha Interiors', 'Aakansha Interior Designer', 'Akansha Interior Designer', 'Aakasha Interior Designer'], url: url('/'), telephone: `+${site.whatsapp}`,
  image: url('/hero/land-day-1200.webp'), logo: url('/favicon.svg'), description: 'Interior design for homes, villas, apartments, modular kitchens and shops in Jaipur and Bhilwara.',
  founder: { '@id': person['@id'] }, areaServed: ['Jaipur', 'Bhilwara'].map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Rajasthan' } })),
}
const crumbs = (...c: [string, string][]) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'] as [string, string], ...c].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })) })

const fixed: Record<string, [string, string, boolean?]> = {
  '/': ['Aakansha Interiors | Interior Designer Jaipur, Bhilwara', 'Aakansha is an interior designer for homes, villas and modular kitchens in Jaipur and Bhilwara, Rajasthan. See the studio’s approach and start on WhatsApp.'],
  '/studio': ['About Aakansha, Interior Designer | Studio', 'The thinking, materials and working process behind Aakansha’s interior design studio, for homes and villas in Jaipur.'],
  '/projects': ['Interior Design Projects | Aakansha, Jaipur', 'Interior designs by Aakansha in 3D: a villa with a pink stone hall, a taupe modular kitchen, bedrooms and living rooms.'],
  '/services': ['Interior Design Services in Jaipur | Aakansha', 'Full home interiors, villas, apartments, modular kitchens, bespoke furniture, shops, turnkey work and single consultations in Jaipur.'],
  '/contact': ['Contact Aakansha, Interior Designer | Jaipur, Bhilwara', 'Tell Aakansha about your home, villa, flat or shop. The form writes your enquiry and opens WhatsApp, ready to send.'],
  '/journal': ['Interior Design Ideas and Guides | Aakansha', `${articles.length} short, practical guides for Indian homes: kitchens, bedrooms, colour, lighting, materials, storage, budgets and more.`],
  '/credits': ['Image credits and privacy | Aakansha', 'Photograph credits and privacy information for this website.', false],
}
/** Guides for seaside homes stay readable but are not offered to search engines: this studio works in Jaipur. */
const away = new Set(['beach-house-interiors', 'metals-in-humid-cities', 'homes-in-humid-coastal-cities'])
/** Title, description and structured data for one address. Used while building every page and when moving between pages. */
export function head(path: string, parts: Part[] | null = null): Head {
  const image = url('/hero/land-day-1200.webp'), f = fixed[path]
  if (f) return { title: f[0], description: f[1], index: f[2] ?? true, image, schema: path === '/' ? [{ '@type': 'WebSite', name: 'Aakansha Interiors', alternateName: 'AAKANSHA', url: url('/') }, business, person] : [business, person, crumbs([f[0].split(' | ')[0], path])] }
  const l = localPages.find((x) => x.path === path)
  if (l) return { title: l.title, description: l.description, index: true, image: url(`/images/${l.image.src}.webp`), schema: [business, person, ...(l.guide ? [] : [{ '@type': 'Service', name: l.h1, description: l.description, provider: { '@id': business['@id'] }, areaServed: l.city ?? 'Jaipur' }]), crumbs([l.label, path])] }
  const [, section, slug] = path.split('/'), a = section === 'journal' ? articleBySlug(slug) : undefined
  if (a) {
    const description = summary(parts) || topics.find((t) => t.id === a.topic)!.line, img = url(`/images/${a.shot.src}.webp`)
    return { title: a.title.length > 48 ? a.title : `${a.title} | Aakansha`, description, index: !away.has(a.slug), image: img, schema: [{ '@type': 'Article', headline: a.title, description, image: img, datePublished: '2026-12-27', author: person, publisher: { '@id': business['@id'] }, mainEntityOfPage: url(path) }, business, crumbs(['Journal', '/journal'], [a.title, path])] }
  }
  const p = section === 'projects' ? projects.find((x) => x.slug === slug) : undefined
  if (p) {
    const img = url(`/images/${p.views[0].src}.webp`)
    return { title: `${p.title} | Aakansha Interiors`, description: `${p.type} designed by Aakansha. ${p.line}`, index: true, image: img, schema: [{ '@type': 'CreativeWork', name: p.title, description: p.line, image: p.views.map((v) => url(`/images/${v.src}.webp`)), creator: person, url: url(path) }, business, crumbs(['Projects', '/projects'], [p.title, path])] }
  }
  return { title: 'Page not found | Aakansha', description: '', index: false, image, schema: [] }
}
export const allPaths = [...Object.keys(fixed), ...localPages.map((l) => l.path), ...projects.map((p) => `/projects/${p.slug}`), ...articles.map((a) => `/journal/${a.slug}`)]
export const indexPaths = allPaths.filter((p) => head(p).index)
