import type { ImageKey } from '../components/ui/Picture'
import list from './journal.json'

/** Each topic is one text file in src/content/journal. An article starts with "=== address | title | room"; the room picks its picture. */
export const topics = [
  { id: 'simple-rooms', name: 'Simple room designs', line: 'Hall, bedroom, kitchen, bathroom, flat and shop, with sizes.' },
  { id: 'simple-furniture', name: 'Simple furniture, wall and ceiling designs', line: 'TV unit, almirah, mandir, doors, tiles, POP and colours.' },
  { id: 'living-rooms', name: 'Living rooms', line: 'Sofas, layouts, television walls and rooms people stay in.' },
  { id: 'bedrooms', name: 'Bedrooms', line: 'Sleep, storage and calm, down to the bedside switch.' },
  { id: 'kitchens', name: 'Kitchens', line: 'Heights, layouts, cabinets and worktops that survive daily cooking.' },
  { id: 'bathrooms', name: 'Bathrooms', line: 'Tiles, slopes, storage and dry floors.' },
  { id: 'dining-and-entrances', name: 'Dining, entrances and pooja rooms', line: 'The table, the first step inside and the quiet corner.' },
  { id: 'children-and-work', name: 'Children’s rooms and home offices', line: 'Rooms for growing, studying and working.' },
  { id: 'colour', name: 'Colour', line: 'Choosing it, testing it and living with it.' },
  { id: 'lighting', name: 'Lighting', line: 'Where to put a lamp, how warm it should be and what to switch together.' },
  { id: 'materials', name: 'Materials and finishes', line: 'Stone, timber, tile, plaster and cloth, and how each one ages.' },
  { id: 'apartments-and-storage', name: 'Apartments and storage', line: 'More room from the same square feet.' },
  { id: 'planning-and-budget', name: 'Planning, budgets and hiring', line: 'What happens before the first wall is painted.' },
  { id: 'villas-and-shops', name: 'Villas, shops and studios', line: 'Large homes, and rooms that have to earn their keep.' },
  { id: 'indian-homes', name: 'Indian homes, weather and festivals', line: 'Monsoon, heat, guests, vastu and Diwali.' },
]
type Shot = { src: ImageKey; alt: string }
const shots: Record<string, Shot[]> = {
  materials: [{ src: 'mat-marble', alt: 'White marble with grey veins' }, { src: 'mat-travertine', alt: 'Warm travertine surface' }, { src: 'mat-wood', alt: 'Dark timber grain' }],
  colour: [{ src: 'svc-consult', alt: 'Colour samples held over drawings' }, { src: 'mat-plaster', alt: 'Hand-finished plaster wall' }, { src: 'about', alt: 'Vaulted ceiling in warm light' }],
  living: [{ src: 'sig-living', alt: 'Living room with a cream sofa and low tables' }, { src: 'svc-residential', alt: 'Beige sofa with dark cushions below a large abstract painting' }, { src: 'pent-cover', alt: 'Living room with tall windows and deep seating' }],
  bedroom: [{ src: 'sig-bedroom', alt: 'Bedroom with timber details and soft lighting' }, { src: 'apt-2', alt: 'Bed in layered neutral linen with a timber headboard' }, { src: 'pent-wide', alt: 'Bedroom with a large bed and a chandelier' }],
  kitchen: [{ src: 'svc-kitchen', alt: 'Timber kitchen with a marble splashback' }, { src: 'apt-1', alt: 'Curved timber kitchen with a marble splashback' }, { src: 'sig-kitchen', alt: 'Kitchen with a veined marble island' }],
  bathroom: [{ src: 'sig-bath', alt: 'Bathroom with a marble vanity and two basins' }, { src: 'priv-wide', alt: 'Bathroom with a walk-in shower' }, { src: 'priv-1', alt: 'Shower lined in travertine tile with black fittings' }],
  dining: [{ src: 'res-wide', alt: 'Dining table with a vase of flowers' }, { src: 'sig-dining', alt: 'Dining table in front of a window' }, { src: 'apt-wide', alt: 'Dining table with chairs, a plant and pendant lights' }],
  kids: [{ src: 'res-1', alt: 'Quiet bedroom in soft daylight' }, { src: 'priv-2', alt: 'Sunlight across a timber cabinet and floor' }, { src: 'svc-consult', alt: 'Colour samples held over drawings' }],
  office: [{ src: 'svc-planning', alt: 'Architectural drawings with pencils and a ruler' }, { src: 'svc-consult', alt: 'Colour samples held over drawings' }, { src: 'priv-2', alt: 'Sunlight across a timber cabinet and floor' }],
  commercial: [{ src: 'svc-commercial', alt: 'Restaurant corner with a round table' }, { src: 'com-cover', alt: 'Dark-framed beige sofa in a calm lounge' }, { src: 'com-wide', alt: 'Lobby with timber walls and designer furniture' }],
  villa: [{ src: 'villa-wide', alt: 'Villa living room with several sofas' }, { src: 'svc-villa', alt: 'House with a pool at its centre' }, { src: 'villa-2', alt: 'Staircase with a glass rail beside a marble wall' }],
  apartment: [{ src: 'apt-cover', alt: 'Open kitchen and living room in an apartment' }, { src: 'svc-apartment', alt: 'Apartment living room with simple furniture' }, { src: 'sig-wardrobe', alt: 'Walk-in wardrobe with a mirror and a stool' }],
}
export const articles = list.map(([slug, title, topic, room], n) => ({ slug, title, topic, shot: (shots[room] ?? shots.living)[n % 3] }))
export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug)
export const articlesIn = (topic: string) => articles.filter((a) => a.topic === topic)
/** The next few in the same topic, wrapping round, so every article is linked from several others. */
export function nearby(slug: string, n = 4) {
  const all = articlesIn(articleBySlug(slug)?.topic ?? ''), i = all.findIndex((a) => a.slug === slug)
  return Array.from({ length: Math.min(n, all.length - 1) }, (_, k) => all[(i + k + 1) % all.length])
}

export type Part = { kind: 'h' | 'p' | 'q'; text: string } | { kind: 'list'; items: string[] }
const files = import.meta.glob<string>('../content/journal/*.md', { query: '?raw', import: 'default' })
export async function readArticle(slug?: string): Promise<Part[] | null> {
  const a = articleBySlug(slug)
  if (!a) return null
  const block = (await files[`../content/journal/${a.topic}.md`]()).split(/^=== /m).find((b) => b.split('|')[0].trim() === slug) ?? ''
  const parts: Part[] = []
  for (const raw of block.split('\n').slice(1)) {
    const l = raw.trim(), last = parts[parts.length - 1]
    if (!l) continue
    if (l.startsWith('## ')) parts.push({ kind: 'h', text: l.slice(3) })
    else if (l.startsWith('? ')) parts.push({ kind: 'q', text: l.slice(2) })
    else if (l.startsWith('- ')) { if (last?.kind === 'list') last.items.push(l.slice(2)); else parts.push({ kind: 'list', items: [l.slice(2)] }) }
    else parts.push({ kind: 'p', text: l })
  }
  return parts
}
/** Cut at a sentence or a word, for search results. */
export function summary(parts: Part[] | null) {
  const p = parts?.find((x) => x.kind === 'p'), t = p?.kind === 'p' ? p.text : ''
  if (t.length <= 158) return t
  const s = t.slice(0, 158), dot = s.lastIndexOf('. ')
  return dot > 90 ? s.slice(0, dot + 1) : `${s.slice(0, s.lastIndexOf(' ', 154))}…`
}
