import type { ImageKey } from '../components/ui/Picture'

export interface Project {
  slug: string
  group: 'villas' | 'kitchens' | 'bedrooms' | 'living'
  title: string
  line: string
  type: string
  overview: string
  concept: string
  materials: { name: string; use: string }[]
  /** The first view is the cover. */
  views: { src: ImageKey; alt: string }[]
}

/** Aakansha's own designs, shown as 3D views. Add a city, size or finished photographs only when they are known to be true. */
export const projects: Project[] = [
  {
    slug: 'pink-stone-villa', group: 'villas', title: 'The Pink Stone Villa', type: 'Double-height hall, dining and sitting room',
    line: 'A two-storey hall with carved railings, a curved stair and patterned tiles.',
    overview: 'The hall rises through both floors, with the family seating and the dining table side by side below. Pink columns and carved balcony railings run around it, so the upstairs rooms always look down on the life of the house.',
    concept: 'The pattern is kept to a few places: the railings, the jali arch and the floor under the table. Walls, sofas and marble stay pale, so the carving is easy to notice and the room does not feel crowded.',
    materials: [{ name: 'Pink stone finish', use: 'Columns, railings and door frames' }, { name: 'Carved jali', use: 'Arch between the hall and the sitting room' }, { name: 'Patterned tiles', use: 'Floor under the sofas and dining table' }, { name: 'Ring chandelier', use: 'Hung through the full height of the hall' }],
    views: [
      { src: 'work-hall', alt: 'Double-height hall with pink stone columns, carved railings, a ring chandelier and pale sofas' },
      { src: 'work-dining', alt: 'Dining table for eight on patterned tiles beside a curved staircase, under a balcony with pink railings' },
      { src: 'work-jali', alt: 'Sitting room with a carved pink jali arch, lit wall niches and an L-shaped cream sofa' },
    ],
  },
  {
    slug: 'taupe-modular-kitchen', group: 'kitchens', title: 'The Taupe Kitchen', type: 'Modular kitchen',
    line: 'Glossy taupe shutters, a marble-look wall and light under every cabinet.',
    overview: 'The counter turns the corner from the sink to the hob, with drawers below and closed cabinets above. The fridge, oven, microwave and vegetable baskets stand together on the opposite wall, close to the door.',
    concept: 'One cabinet colour runs through the whole room. Black-framed glass shutters break it up at the ends, and a strip of light under the wall units falls on the counter where the cutting is done.',
    materials: [{ name: 'Glossy taupe shutters', use: 'Base and wall cabinets' }, { name: 'Marble-look slab', use: 'Wall behind the counter' }, { name: 'Tinted glass', use: 'Display cabinets with inside lights' }, { name: 'Cane baskets', use: 'Onions, potatoes and fruit' }],
    views: [
      { src: 'work-kitchen-1', alt: 'Taupe modular kitchen with a hob between two windows, a chimney and a lit marble-look wall' },
      { src: 'work-kitchen-2', alt: 'L-shaped counter with a black sink, taupe cabinets and glass-fronted wall units' },
      { src: 'work-kitchen-3', alt: 'Kitchen wall with a double-door fridge, built-in oven, cane baskets and a tall lit glass cabinet' },
    ],
  },
  {
    slug: 'botanical-bedroom', group: 'bedrooms', title: 'The Botanical Bedroom', type: 'Bedroom with a sitting corner',
    line: 'A painted garden behind the bed, with rust leather and soft light.',
    overview: 'A leaf and bird wallpaper fills a curved panel behind the bed. Its rust colour returns in the headboard and two armchairs, which make a small corner for tea by the window.',
    concept: 'Only one wall carries the picture. The others are plain, and light hidden around the panel and in two rounded niches makes the room warm at night without a bright lamp in the eyes.',
    materials: [{ name: 'Botanical wallpaper', use: 'Panel behind the bed and a strip by the curtain' }, { name: 'Rust leather finish', use: 'Headboard and armchairs' }, { name: 'White marble finish', use: 'Floor' }, { name: 'Round rug', use: 'Under the bed and the seating' }],
    views: [
      { src: 'work-mural-1', alt: 'Bedroom with a lit botanical wallpaper panel, rust headboard, two armchairs and a round rug' },
      { src: 'work-mural-2', alt: 'Side view of the bedroom with two lit wall niches, tall plants and layered curtains' },
    ],
  },
  {
    slug: 'palm-leaf-living-room', group: 'living', title: 'The Palm Leaf Living Room', type: 'Living and dining room',
    line: 'Large brown leaves on one wall, and a long low unit for the television.',
    overview: 'Living and dining share one room. The sofa sits under a leaf wallpaper with a lit, curved edge, and the marble-top table stands in front of it, so people eating and people resting can still talk.',
    concept: 'Brown and cream come from the wallpaper and are repeated in the cushions, chairs and wood. The television wall is kept light, with two floating shelves and closed storage near the floor.',
    materials: [{ name: 'Leaf wallpaper', use: 'Wall behind the sofa' }, { name: 'Wood slats and marble-look panel', use: 'Television wall' }, { name: 'Marble-look top', use: 'Dining table' }, { name: 'Two-layer curtains', use: 'Full height of the window wall' }],
    views: [{ src: 'work-leaf', alt: 'Living room with a lit palm leaf wallpaper, cream sofa, marble-top dining table and wall-mounted television' }],
  },
  {
    slug: 'marble-panel-bedroom', group: 'bedrooms', title: 'The Marble Panel Bedroom', type: 'Bedroom with wardrobes',
    line: 'Wardrobes on both sides, and one marble panel to look at.',
    overview: 'Full-height wardrobes stand on both sides of the room, with a cushioned seat and drawers under the window. The bed wall has a single marble-look panel, lit from its edges.',
    concept: 'The lower third of the wall is ribbed, and the same ribs continue on the wardrobe doors. Your eye reads the storage as part of the wall, so a room with many cupboards still feels calm.',
    materials: [{ name: 'Marble-look slab', use: 'Lit panel beside the bed' }, { name: 'Ribbed panelling', use: 'Lower wall and wardrobe doors' }, { name: 'Black bar handles', use: 'Wardrobes' }, { name: 'Fabric seat', use: 'Under the window, with drawers below' }],
    views: [{ src: 'work-marble', alt: 'Bedroom with a lit marble-look wall panel, ribbed panelling, full-height wardrobes and a window seat' }],
  },
  {
    slug: 'stone-panel-living-room', group: 'living', title: 'The Stone Panel Living Room', type: 'Living room',
    line: 'A compact room with a stone panel, a corner sofa and one green painting.',
    overview: 'A corner sofa leaves the way to both doors open. Behind it, a grey-brown stone panel runs up to the ceiling with a line of light on each side, and simple mouldings frame the rest of the wall.',
    concept: 'The strong colour is saved for the painting. Green and peach cushions pick it up, and the walls, rug and curtains stay quiet, so the room can be changed later by changing the cushions.',
    materials: [{ name: 'Stone-look slab', use: 'Centre of the sofa wall' }, { name: 'Wall mouldings', use: 'Painted in the wall colour' }, { name: 'Suede-look fabric', use: 'Corner sofa' }, { name: 'Dark wood', use: 'Doors and frames' }],
    views: [{ src: 'work-stone', alt: 'Living room with a lit stone panel, brown corner sofa, green abstract painting and round white tables' }],
  },
]
