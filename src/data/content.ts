import type { ImageKey } from '../components/ui/Picture'

export const spaces: { id: string; name: string; text: string; src: ImageKey; alt: string }[] = [
  { id: 'living', name: 'Living rooms', text: 'Seating arranged for conversation first, screens second.', src: 'sig-living', alt: 'Curved sofa in front of a slatted timber wall' },
  { id: 'bedrooms', name: 'Bedrooms', text: 'Low light, soft edges and nothing on show that belongs in a drawer.', src: 'sig-bedroom', alt: 'Bedroom with a low upholstered bed and lit glass wardrobe' },
  { id: 'kitchens', name: 'Kitchens', text: 'Planned around the cook, finished like furniture.', src: 'sig-kitchen', alt: 'Kitchen with a boldly veined marble island and oak parquet floor' },
  { id: 'dining', name: 'Dining', text: 'One table, one good light above it, and room to push back a chair.', src: 'sig-dining', alt: 'Dining table with black chairs beside a wide window onto fields' },
  { id: 'bathrooms', name: 'Bathrooms', text: 'Stone laid in long pieces, so the eye can rest.', src: 'sig-bath', alt: 'Stone vanity with two basins under warm concealed lighting' },
  { id: 'wardrobes', name: 'Walk-in wardrobes', text: 'Measured to what you own, lit so colours read true.', src: 'sig-wardrobe', alt: 'Walk-in wardrobe with a round mirror, sliding doors and glass-fronted hanging space' },
]

export const principles = [
  { name: 'Material selection', text: 'We choose stone, timber and cloth by hand and in daylight, for how they will look in ten years.' },
  { name: 'Spatial harmony', text: 'Proportion comes before decoration. A well-shaped room needs very little added to it.' },
  { name: 'Natural light', text: 'We plan around the sun: which rooms wake first, and where the evening ends.' },
  { name: 'Bespoke furniture', text: 'When the right piece does not exist, we draw it and have it made.' },
  { name: 'Functional elegance', text: 'A handle should feel as good as it looks. Beauty that gets in the way is taken out.' },
  { name: 'Timeless design', text: 'We avoid what will date. The aim is a room you never feel the need to redo.' },
]

export const services: { id: string; name: string; short: string; text: string; includes: string[]; src: ImageKey; alt: string }[] = [
  { id: 'luxury-residential-interiors', name: 'Luxury Residential Interiors', short: 'Whole homes, designed as one idea.', text: 'We design every room of a house together, so that materials, light and joinery carry from the front door to the last bedroom.', includes: ['Interior architecture', 'Lighting and joinery design', 'Furniture and styling'], src: 'svc-residential', alt: 'Pale sofa beneath a large framed artwork' },
  { id: 'villa-interior-design', name: 'Villa Interior Design', short: 'Interiors that belong to their garden.', text: 'Villas live outdoors as much as in. We plan terraces, courts and rooms as one, and choose finishes that stand up to sun and water.', includes: ['Indoor and outdoor planning', 'Climate-aware finishes', 'Guest and staff areas'], src: 'svc-villa', alt: 'Villa court with a narrow pool, planting and stone paving' },
  { id: 'apartment-interior-design', name: 'Apartment Interior Design', short: 'More room, without more area.', text: 'Careful planning and built-in storage let an apartment feel larger and calmer. We work within building rules from the start.', includes: ['Layout and storage study', 'Built-in furniture', 'Building approvals support'], src: 'svc-apartment', alt: 'Bright apartment living room with rounded armchairs' },
  { id: 'space-planning', name: 'Space Planning', short: 'The plan, before anything else.', text: 'For new builds and renovations: how rooms connect, where doors swing, what you see when you walk in. Small moves here save the most later.', includes: ['Measured drawings', 'Two or three layout options', 'Furniture plan'], src: 'svc-planning', alt: 'Architectural floor plans with pens and an instrument on a desk' },
  { id: 'bespoke-furniture', name: 'Bespoke Furniture', short: 'Drawn for one room, made once.', text: 'Tables, beds, seating and cabinets drawn to the room and built by specialist workshops, with samples approved by you.', includes: ['Design drawings', 'Material samples', 'Workshop supervision'], src: 'svc-furniture', alt: 'Hands marking a piece of timber with a pencil' },
  { id: 'modular-kitchen-design', name: 'Modular Kitchen Design', short: 'Precise units, warm materials.', text: 'The efficiency of a modular system with finishes that belong to the rest of the house. Planned around how you cook and who joins you.', includes: ['Work-flow planning', 'Appliance integration', 'Stone and cabinet selection'], src: 'svc-kitchen', alt: 'Timber kitchen with a marble splashback and concealed lighting' },
  { id: 'commercial-interiors', name: 'Commercial Interiors', short: 'Public rooms people want to stay in.', text: 'Offices, restaurants, showrooms and hospitality. We translate what a business stands for into a room its guests can feel.', includes: ['Concept and brand fit', 'Guest and staff flow', 'Durable specification'], src: 'svc-commercial', alt: 'Restaurant corner with a woven pendant over a round table' },
  { id: 'turnkey-interior-solutions', name: 'Turnkey Interior Solutions', short: 'One team, from drawing to keys.', text: 'We manage design, procurement, site work and installation, and hand over a finished home. You deal with one point of contact.', includes: ['Budget and schedule', 'Contractor coordination', 'Snagging and handover'], src: 'svc-turnkey', alt: 'Hand polishing a timber surface with a cloth' },
  { id: 'design-consultation', name: 'Design Consultation', short: 'A clear answer to a specific question.', text: 'A focused session on a room, a plan or a palette, for clients who want direction before committing to a full project.', includes: ['Site or online session', 'Written recommendations', 'Material direction'], src: 'svc-consult', alt: 'Hand holding a fan of material samples over a sketchbook' },
]

export const materials: { id: string; name: string; text: string; src: ImageKey }[] = [
  { id: 'marble', name: 'Natural marble', text: 'Bookmatched where it matters, honed where it is walked on.', src: 'mat-marble' },
  { id: 'travertine', name: 'Travertine', text: 'Warm, porous and calm. Better with age.', src: 'mat-travertine' },
  { id: 'wood', name: 'Oak and walnut', text: 'Chosen by the board, oiled rather than lacquered.', src: 'mat-wood' },
  { id: 'brass', name: 'Brass', text: 'Left unsealed, so hands polish it over time.', src: 'mat-brass' },
  { id: 'linen', name: 'Linen', text: 'It filters light before it covers a window.', src: 'mat-linen' },
  { id: 'stone', name: 'Premium stone', text: 'Onyx and quartzite, used once and used well.', src: 'mat-stone' },
  { id: 'plaster', name: 'Textured plaster', text: 'Trowelled by hand to catch a low sun.', src: 'mat-plaster' },
]

export const process = [
  { name: 'Discover', text: 'We visit, measure and listen: how you live, what you keep, what has never worked.' },
  { name: 'Concept', text: 'One clear idea for the space, shown in plan, sketches and a first palette.' },
  { name: 'Design development', text: 'Every room drawn in detail, from joinery to the last light switch.' },
  { name: 'Material selection', text: 'Samples seen together, in your light, before anything is ordered.' },
  { name: 'Execution', text: 'Makers and site teams coordinated against one programme and one budget.' },
  { name: 'Final styling', text: 'Furniture, art and linen placed. You walk into a finished home.' },
]

export const testimonials = [
  { quote: 'A few sentences from a client will sit here, about how the house feels to live in now.', by: 'Client name, residence' },
  { quote: 'A second voice could speak about the process: how decisions were made and kept.', by: 'Client name, apartment' },
  { quote: 'A business owner might describe how guests use the room differently.', by: 'Client name, commercial space' },
]
