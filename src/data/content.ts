import type { ImageKey } from '../components/ui/Picture'

export const spaces: { id: string; name: string; text: string; src: ImageKey; alt: string }[] = [
  { id: 'living', name: 'Living rooms', text: 'Chairs close enough to talk without raising your voice.', src: 'work-leaf', alt: 'Living room with a lit palm leaf wallpaper and a cream sofa' },
  { id: 'bedrooms', name: 'Bedrooms', text: 'A switch you can reach from bed, and a wardrobe that shuts.', src: 'work-marble', alt: 'Bedroom with a lit marble-look panel and full-height wardrobes' },
  { id: 'kitchens', name: 'Kitchens', text: 'Counter height set by the person who cooks most.', src: 'work-kitchen-2', alt: 'Taupe modular kitchen with a black sink and glass-fronted wall units' },
  { id: 'dining', name: 'Dining', text: 'One table, one good light above it, and room to push back a chair.', src: 'work-dining', alt: 'Dining table for eight on patterned tiles beside a curved staircase' },
  { id: 'bathrooms', name: 'Bathrooms', text: 'Large stone pieces, few joints, a floor that dries.', src: 'sig-bath', alt: 'Stone vanity with two basins under warm concealed lighting' },
  { id: 'wardrobes', name: 'Walk-in wardrobes', text: 'Measured to what you own, lit so colours read true.', src: 'sig-wardrobe', alt: 'Walk-in wardrobe with a round mirror, sliding doors and glass-fronted hanging space' },
]

export const principles = [
  { name: 'Stone is chosen in the yard', text: 'Two slabs of the same marble can look unrelated. We ask you to see the actual slab before it is cut.' },
  { name: 'Furniture goes on the plan first', text: 'We draw the bed, sofa and dining table before the walls are fixed. Switches and lights follow them.' },
  { name: 'Afternoon sun is a design problem', text: 'West rooms in Jaipur are hard to use in May. We sort out shade before we talk about curtains.' },
  { name: 'Carpenters get full drawings', text: 'Every drawer, handle and gap is on paper, so nobody has to guess on site.' },
  { name: 'Open shelves are rationed', text: 'This city is dusty. If you will not wipe it every week, it gets a door.' },
  { name: 'Old furniture is welcome', text: 'A grandmother’s almirah is often better timber than anything new. We plan a place for it.' },
]

export const services: { id: string; name: string; short: string; text: string; includes: string[]; src: ImageKey; alt: string }[] = [
  { id: 'luxury-residential-interiors', name: 'Luxury Residential Interiors', short: 'The full house, every room.', text: 'We design every room of a house together, so that materials, light and joinery carry from the front door to the last bedroom.', includes: ['Interior architecture', 'Lighting and joinery design', 'Furniture and styling'], src: 'svc-residential', alt: 'Pale sofa beneath a large framed artwork' },
  { id: 'villa-interior-design', name: 'Villa Interior Design', short: 'Houses with stairs, courts and terraces.', text: 'Villas live outdoors as much as in. We plan terraces, courts and rooms as one, and choose finishes that stand up to sun and water.', includes: ['Indoor and outdoor planning', 'Climate-aware finishes', 'Guest and staff areas'], src: 'svc-villa', alt: 'Villa court with a narrow pool, planting and stone paving' },
  { id: 'apartment-interior-design', name: 'Apartment Interior Design', short: '2, 3 and 4 BHK flats.', text: 'Careful planning and built-in storage let an apartment feel larger and calmer. We work within building rules from the start.', includes: ['Layout and storage study', 'Built-in furniture', 'Building approvals support'], src: 'svc-apartment', alt: 'Bright apartment living room with rounded armchairs' },
  { id: 'space-planning', name: 'Space Planning', short: 'Floor plans before you build or break.', text: 'For new builds and renovations: how rooms connect, where doors swing, what you see when you walk in. Small moves here save the most later.', includes: ['Measured drawings', 'Two or three layout options', 'Furniture plan'], src: 'svc-planning', alt: 'Architectural floor plans with pens and an instrument on a desk' },
  { id: 'bespoke-furniture', name: 'Bespoke Furniture', short: 'Beds, tables and storage made to size.', text: 'Tables, beds, seating and cabinets drawn to the room and built by specialist workshops, with samples approved by you.', includes: ['Design drawings', 'Material samples', 'Workshop supervision'], src: 'svc-furniture', alt: 'Hands marking a piece of timber with a pencil' },
  { id: 'modular-kitchen-design', name: 'Modular Kitchen Design', short: 'Straight, L, U, parallel or island.', text: 'The efficiency of a modular system with finishes that belong to the rest of the house. Planned around how you cook and who joins you.', includes: ['Work-flow planning', 'Appliance integration', 'Stone and cabinet selection'], src: 'svc-kitchen', alt: 'Timber kitchen with a marble splashback and concealed lighting' },
  { id: 'commercial-interiors', name: 'Commercial Interiors', short: 'Shops, offices, cafés and studios.', text: 'Offices, restaurants, showrooms and hospitality. We plan how people enter, wait, pay and leave, and pick finishes that survive daily use.', includes: ['Concept and brand fit', 'Guest and staff flow', 'Durable specification'], src: 'svc-commercial', alt: 'Restaurant corner with a woven pendant over a round table' },
  { id: 'turnkey-interior-solutions', name: 'Turnkey Interior Solutions', short: 'Design and site work handled together.', text: 'We manage design, procurement, site work and installation, and hand over a finished home. You deal with one point of contact.', includes: ['Budget and schedule', 'Contractor coordination', 'Snagging and handover'], src: 'svc-turnkey', alt: 'Hand polishing a timber surface with a cloth' },
  { id: 'design-consultation', name: 'Design Consultation', short: 'One session on one problem.', text: 'A focused session on a room, a plan or a palette, for clients who want direction before committing to a full project.', includes: ['Site or online session', 'Written recommendations', 'Material direction'], src: 'svc-consult', alt: 'Hand holding a fan of material samples over a sketchbook' },
]

export const materials: { id: string; name: string; text: string; src: ImageKey }[] = [
  { id: 'marble', name: 'Natural marble', text: 'Makrana is a short drive from Jaipur, so we start there.', src: 'mat-marble' },
  { id: 'travertine', name: 'Travertine', text: 'Has tiny holes. Have them filled for floors, leave them on walls.', src: 'mat-travertine' },
  { id: 'wood', name: 'Oak and walnut', text: 'Oiled, so a scratch can be rubbed out.', src: 'mat-wood' },
  { id: 'brass', name: 'Brass', text: 'Goes dull, then beautiful. Or polish it with tamarind.', src: 'mat-brass' },
  { id: 'linen', name: 'Linen', text: 'For the sheer layer. Expect creases.', src: 'mat-linen' },
  { id: 'stone', name: 'Premium stone', text: 'Onyx and quartzite, for one wall or one counter.', src: 'mat-stone' },
  { id: 'plaster', name: 'Textured plaster', text: 'Lime plaster, close to Jaipur’s own araish.', src: 'mat-plaster' },
]

export const process = [
  { name: 'Site visit', text: 'We measure, photograph and ask a lot of questions. Where do the shoes pile up? Who cooks?' },
  { name: 'Layout', text: 'Two or three floor plans with furniture drawn in. You mark them up.' },
  { name: 'Drawings', text: 'Kitchen, wardrobes, ceiling, wiring and plumbing, each on its own sheet.' },
  { name: 'Samples', text: 'Stone, laminate, fabric and paint, looked at together in your own rooms.' },
  { name: 'Site work', text: 'One schedule for the electrician, carpenter, tiler and painter, in that order.' },
  { name: 'Moving in', text: 'Curtains up, lamps set, snags listed and fixed.' },
]

