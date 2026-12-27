import type { ImageKey } from '../components/ui/Picture'
/** Local pages. Say only what is true of Jaipur homes in general; add real local projects here once there are some. */
export interface LocalPage {
  path: string; label: string; title: string; description: string; h1: string; lead: string; ask: string; topic: string
  image: { src: ImageKey; alt: string }; parts: { h: string; p: string[]; list?: string[] }[]; faq: [string, string][]
}
export const localPages: LocalPage[] = [
  {
    path: '/interior-designer-jaipur', label: 'Interior designer in Jaipur', topic: 'planning-and-budget',
    title: 'Interior Designer in Jaipur | Aakansha Interiors', description: 'Aakansha designs homes, villas, apartments and shops in Jaipur: layout, materials, lighting, furniture and site coordination. Start with a message on WhatsApp.',
    h1: 'Interior designer in Jaipur', lead: 'Homes planned for Jaipur’s light, heat and dust, and for the way your family really lives.', ask: 'interior design for my home in Jaipur',
    image: { src: 'res-cover', alt: 'Living room with a classic bust and a tufted sofa' },
    parts: [
      { h: 'Designing for this city', p: ['Jaipur has strong sun for most of the year, a long dry summer and fine dust that finds every open shelf. A good interior here answers those three things first. Colour and furniture come after.'], list: ['Curtains in two layers, so west-facing rooms stay usable in the afternoon', 'Closed storage where dust settles, open shelves only where you will clean', 'Stone or tile floors that stay cool, with rugs for the short winter', 'Finishes that do not fade or crack in dry heat'] },
      { h: 'Materials close to home', p: ['Rajasthan is one of the best places in India to buy stone. White marble from Makrana, blue-grey and brown Kota stone and yellow Jaisalmer stone are all quarried in the state. Hand-block printed cotton, blue pottery and polished lime plaster, known locally as araish, are Jaipur’s own crafts.', 'We use them in small, considered amounts. One araish wall or a block-printed headboard is plenty. A room full of motifs starts to look like a hotel lobby.'] },
      { h: 'What we can take on', p: ['Work can cover one room or the entire home.'], list: ['Full home interiors for flats, builder floors and independent houses', 'Villa interiors, including stairs, courtyards and terraces', 'Modular kitchens and wardrobes', 'Shops, offices and studios', 'A single consultation on a plan, a room or a palette'] },
      { h: 'How it begins', p: ['Send a floor plan or a few phone photographs on WhatsApp, with your area and the date you hope to move in. We reply with questions, then agree the scope and the cost in writing before any drawing starts.'] },
    ],
    faq: [
      ['How much does an interior designer in Jaipur charge?', 'It depends on the area, the number of rooms and whether you need drawings only or site work too. Ask for a written scope before you compare two prices, because they rarely include the same things.'],
      ['When should I call a designer for a new flat?', 'Before the electrician starts. Moving a switch on a drawing costs nothing; moving it after plaster costs money and dust.'],
      ['Can I use my old furniture?', 'Yes. Send its measurements with the floor plan. Solid timber pieces are often worth polishing or covering again.'],
    ],
  },
  {
    path: '/modular-kitchen-jaipur', label: 'Modular kitchen in Jaipur', topic: 'kitchens',
    title: 'Modular Kitchen in Jaipur | Design by Aakansha', description: 'Modular kitchen design in Jaipur: straight, L-shaped, U-shaped, parallel and island layouts, with heights, materials and storage planned around your cooking.',
    h1: 'Modular kitchen in Jaipur', lead: 'A kitchen measured to your walls and your height, in materials that can take heat, oil and hard water.', ask: 'a modular kitchen in Jaipur',
    image: { src: 'svc-kitchen', alt: 'Timber kitchen with a marble splashback' },
    parts: [
      { h: 'Choose the layout by the room', p: ['The room usually decides the layout. Measure it before you fall for a photograph.'], list: ['Straight: one wall, for studios and open rooms', 'L-shaped: one corner, comfortable in most flats', 'Parallel: two runs with about 100 to 120 cm between them', 'U-shaped: the most counter, for rooms at least 240 cm wide', 'Island: only when 90 cm or more stays free on every side'] },
      { h: 'Materials for a Jaipur kitchen', p: ['Water in many parts of the city is hard. It leaves white marks on dark, polished counters and on black taps, so lighter stone and brushed fittings look clean for longer.', 'Granite and quartz both suit daily Indian cooking. Marble is beautiful but stains with haldi and lemon; keep it for the splashback or a baking corner. Under the sink, ask for boiling-water-proof plywood.'] },
      { h: 'What decides the cost', p: ['Two kitchens of the same size can differ widely in price. These are the reasons.'], list: ['Cabinet board and its grade', 'Shutter finish: laminate, acrylic, lacquer or veneer', 'Hardware: number of drawers, tall units and corner fittings', 'Counter stone and its edge', 'Chimney, hob and built-in appliances'] },
      { h: 'Before you order', p: ['Decide where water, gas and power will come before tiles go up. Keep a separate point for the water purifier, mixer and fridge, and put the chimney duct on the shortest route outside.'] },
    ],
    faq: [
      ['Which layout is best for a small kitchen?', 'Parallel or L-shaped. Both keep the hob, sink and fridge within a few steps, and leave space to stand.'],
      ['What counter height is comfortable?', 'Usually 85 to 90 cm. Stand with your elbows bent; the counter should be about 10 to 15 cm below them.'],
      ['Is laminate good enough?', 'For most families, yes. A good laminate on good board outlasts an expensive finish on a weak one. Spend on the board and hinges first.'],
    ],
  },
  {
    path: '/villa-interior-design-jaipur', label: 'Villa interiors in Jaipur', topic: 'villas-and-shops',
    title: 'Villa Interior Design in Jaipur | Aakansha', description: 'Villa and independent house interiors in Jaipur. Stairs, double-height rooms, courtyards, stone, lighting and furniture planned as one home.',
    h1: 'Villa interior design in Jaipur', lead: 'A large house needs a few strong ideas, carried through from the gate to the terrace.', ask: 'villa interior design in Jaipur',
    image: { src: 'villa-wide', alt: 'Villa living room with several sofas' },
    parts: [
      { h: 'One house, not ten rooms', p: ['Villas go wrong when each room is designed on its own. We fix the shared things first: one main floor stone, two timbers, one metal and a family of wall colours. Rooms can then have their own character and still belong together.'] },
      { h: 'Use what the old houses knew', p: ['Jaipur’s havelis stayed comfortable with courtyards, deep openings, screens and high ceilings. A new villa can borrow the same thinking.'], list: ['A shaded court or verandah between the garden and the living room', 'Jali screens where you need air and privacy together', 'Lighter colours high up, darker stone near the floor', 'Planting on the west side to soften the evening sun'] },
      { h: 'The rooms people forget', p: ['The formal living room gets all the attention, but daily life happens elsewhere. Plan the family lounge, the store, the staff area, the utility and the place where everyone leaves shoes at the same time as the drawing room.'] },
      { h: 'Working with your architect', p: ['The best moment to begin is while the structure is still on paper. Door positions, beams, false ceilings, air conditioning routes and stair details can then be agreed once, by everyone.'] },
    ],
    faq: [
      ['When should villa interiors start?', 'Ideally before the brickwork. If the house is already built, start before wiring and flooring.'],
      ['Should every floor have the same flooring?', 'Use one stone for halls and stairs. Bedrooms can change to timber or another stone behind a neat threshold.'],
      ['Can the work be done in stages?', 'Yes. Finish wiring, plumbing, floors and wardrobes throughout, then furnish floor by floor.'],
    ],
  },
]
