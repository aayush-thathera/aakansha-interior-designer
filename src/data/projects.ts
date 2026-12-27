import type { ImageKey } from '../components/ui/Picture'

export interface Project {
  slug: string
  category: string
  title: string
  line: string
  type: string
  overview: string
  concept: string
  materials: { name: string; use: string }[]
  cover: { src: ImageKey; alt: string }
  wide: { src: ImageKey; alt: string }
  gallery: { src: ImageKey; alt: string }[]
}

/** Sample projects: design studies shown with licensed photographs until the studio's own work replaces them. */
export const projects: Project[] = [
  {
    slug: 'luxury-residences', category: 'Luxury Residences', title: 'The Panelled House', type: 'Private family residence',
    line: 'Classical rooms, softened for the way a family lives now.',
    overview: 'A study in restraint for a formal house. Panelling, cornices and tall windows stay; heavy furniture gives way to fewer, deeper pieces that invite people to sit down.',
    concept: 'The rooms are arranged around the afternoon. Seating follows the light from the breakfast table to the fireside, so each room has an hour when it is at its best.',
    materials: [{ name: 'Painted timber', use: 'Panelling and arched headboard' }, { name: 'Aged leather', use: 'Fireside seating' }, { name: 'Walnut', use: 'Dining table and joinery' }, { name: 'Sheer linen', use: 'Full-height curtains' }],
    cover: { src: 'res-cover', alt: 'Fireside corner with a brown leather sofa, white lamp and panelled walls' },
    wide: { src: 'res-wide', alt: 'Dining table with white hydrangeas beside a timber-framed bay window' },
    gallery: [{ src: 'res-1', alt: 'Bedroom with arched wall panelling and a lit bedside lamp' }, { src: 'res-2', alt: 'Sitting room corner with sheer curtains and a reading lamp' }],
  },
  {
    slug: 'contemporary-villas', category: 'Contemporary Villas', title: 'House on Still Water', type: 'Villa with pool court',
    line: 'A white villa where every main room ends in water.',
    overview: 'Inside and outside are planned as one floor. Deep roofs shade the glass, and the pool court brings a second, moving light into the living rooms.',
    concept: 'One long view connects the entrance, the living room and the water. Everything that would interrupt it is moved to the edges.',
    materials: [{ name: 'Lime render', use: 'External and courtyard walls' }, { name: 'Pale stone', use: 'Continuous floor to the pool edge' }, { name: 'Cedar', use: 'Ceilings and soffits' }, { name: 'Woven wool', use: 'Living room upholstery' }],
    cover: { src: 'villa-cover', alt: 'White contemporary villa with timber soffits reflected in a long pool' },
    wide: { src: 'villa-wide', alt: 'Long living room with warm plaster walls and lantern pendants, open to the garden' },
    gallery: [{ src: 'villa-1', alt: 'Planted courtyard pool beside a timber-lined pavilion' }, { src: 'villa-2', alt: 'Floating stone stair against a pale wall' }],
  },
  {
    slug: 'modern-apartments', category: 'Modern Apartments', title: 'One Long Room', type: 'City apartment',
    line: 'Walls removed, one stone island left at the centre.',
    overview: 'An open plan that still has places in it. A single marble island divides cooking from company, and timber storage lines the quiet side of the apartment.',
    concept: 'Storage does the work of walls. When everything has a place behind timber, the remaining space can stay calm and open.',
    materials: [{ name: 'Veined marble', use: 'Kitchen island and splashback' }, { name: 'White oak', use: 'Floors throughout' }, { name: 'Smoked timber', use: 'Dining wall' }, { name: 'Washed cotton', use: 'Bed linen' }],
    cover: { src: 'apt-cover', alt: 'Open-plan apartment with a marble island and pale oak floor' },
    wide: { src: 'apt-wide', alt: 'Dining table against a dark timber wall under a cluster of glass globes' },
    gallery: [{ src: 'apt-1', alt: 'Curved timber kitchen with a marble splashback' }, { src: 'apt-2', alt: 'Bed in layered neutral linen with a timber headboard' }],
  },
  {
    slug: 'penthouse-interiors', category: 'Penthouse Interiors', title: 'Above the Treeline', type: 'Penthouse apartment',
    line: 'Dark materials that let the horizon do the talking.',
    overview: 'High rooms can feel exposed. Here deep timber, stone and low furniture give the interior weight, and the glass is left to the view.',
    concept: 'The interior is kept a shade darker than the sky. By day the view is framed; by evening the rooms close in and glow.',
    materials: [{ name: 'Grey marble', use: 'Living room feature wall' }, { name: 'Ribbed walnut', use: 'Bedroom walls' }, { name: 'Black granite', use: 'Bathroom' }, { name: 'Wool', use: 'Hand-tufted rugs' }],
    cover: { src: 'pent-cover', alt: 'Living room with marble and dark timber walls facing full-height windows' },
    wide: { src: 'pent-wide', alt: 'Bedroom with timber wall panels and a ring-shaped glass chandelier' },
    gallery: [{ src: 'pent-1', alt: 'Bed beside corner windows overlooking the coast at dusk' }, { src: 'pent-2', alt: 'Dark stone bathroom with sheer curtains at a tall window' }],
  },
  {
    slug: 'private-spaces', category: 'Private Spaces', title: 'Rooms for One', type: 'Dressing room and bath suite',
    line: 'The rooms nobody else sees, given the most care.',
    overview: 'A dressing room and bathroom planned as a slow sequence: undress, bathe, rest. Each step has its own light and its own material underfoot.',
    concept: 'Noise is a material too. Clothes sit behind glass, fittings are few, and the stone runs unbroken from wall to floor.',
    materials: [{ name: 'Vein-cut travertine', use: 'Shower walls and bench' }, { name: 'Dark bronze', use: 'Fittings and glazing' }, { name: 'Oak', use: 'Floors and curved cabinet' }, { name: 'Leather', use: 'Dressing room chairs' }],
    cover: { src: 'priv-cover', alt: 'Dressing room with open wardrobes, two lounge chairs and an oak floor' },
    wide: { src: 'priv-wide', alt: 'Walk-in shower lined in vein-cut travertine' },
    gallery: [{ src: 'priv-1', alt: 'Travertine shower screen with bronze fittings' }, { src: 'priv-2', alt: 'Curved oak cabinet in low evening sun' }],
  },
  {
    slug: 'commercial-interiors', category: 'Commercial Interiors', title: 'The Long Lounge', type: 'Hospitality lounge and reception',
    line: 'A public room with the manners of a private one.',
    overview: 'Reception, lounge and bar share one floor but not one mood. Lower light and softer seating lead guests from arrival to a longer stay.',
    concept: 'People choose their seat by its back. Every group of chairs has a wall, a screen or a planted edge behind it, so the room feels full before it is.',
    materials: [{ name: 'Black marble', use: 'Reception desk' }, { name: 'Brass', use: 'Edges and inlay' }, { name: 'Slatted timber', use: 'Ceilings and screens' }, { name: 'Bouclé', use: 'Lounge seating' }],
    cover: { src: 'com-cover', alt: 'Hospitality lounge with pale armchairs under a slatted timber ceiling' },
    wide: { src: 'com-wide', alt: 'Reception lounge with timber screens, stone floor and low seating' },
    gallery: [{ src: 'com-1', alt: 'Black marble reception desk with a brass edge' }, { src: 'com-2', alt: 'Curved sofa with amber cushions on a patterned rug' }],
  },
]
