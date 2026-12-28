import type { ImageKey } from '../components/ui/Picture'
import { roomPages } from './rooms'
/** Local pages, for Jaipur unless `city` says otherwise. Say only what is true of homes there in general; add real local projects here once there are some. */
export interface LocalPage {
  path: string; label: string; title: string; description: string; h1: string; lead: string; ask: string; topic: string; city?: 'Bhilwara'; guide?: true
  /** Slugs from projects.ts to show on the page. */
  work?: string[]
  image: { src: ImageKey; alt: string }; parts: { h: string; p: string[]; list?: string[] }[]; faq: [string, string][]
}
export const localPages: LocalPage[] = [
  {
    path: '/interior-designer-jaipur', label: 'Interior designer in Jaipur', topic: 'planning-and-budget',
    title: 'Interior Designer in Jaipur for Homes | Aakansha', description: 'Aakansha designs homes, villas, apartments and shops in Jaipur: layout, materials, lighting, furniture and site coordination. Start with a message on WhatsApp.',
    h1: 'Interior designer in Jaipur', lead: 'Homes planned for Jaipur’s light, heat and dust, and for the way your family really lives.', ask: 'interior design for my home in Jaipur',
    image: { src: 'res-cover', alt: 'Living room with a classic bust and a tufted sofa' },
    parts: [
      { h: 'Designing for this city', p: ['Jaipur has strong sun for most of the year, a long dry summer and fine dust that finds every open shelf. A good interior here answers those three things first. Colour and furniture come after.'], list: ['Curtains in two layers, so west-facing rooms stay usable in the afternoon', 'Closed storage where dust settles, open shelves only where you will clean', 'Stone or tile floors that stay cool, with rugs for the short winter', 'Finishes that do not fade or crack in dry heat'] },
      { h: 'Materials close to home', p: ['Rajasthan is one of the best places in India to buy stone. White marble from Makrana, blue-grey and brown Kota stone and yellow Jaisalmer stone are all quarried in the state. Hand-block printed cotton, blue pottery and polished lime plaster, known locally as araish, are Jaipur’s own crafts.', 'We use them in small, considered amounts. One araish wall or a block-printed headboard is plenty. A room full of motifs starts to look like a hotel lobby.'] },
      { h: 'What we can take on', p: ['Work can cover one room or the entire home.'], list: ['Full home interiors for flats, builder floors and independent houses', 'Villa interiors, including stairs, courtyards and terraces', 'Modular kitchens and wardrobes', 'Shops, offices and studios', 'A single consultation on a plan, a room or a palette'] },
      { h: 'How it begins', p: ['Send a floor plan or a few phone photographs on WhatsApp, with your area and the date you hope to move in. We reply with questions, then agree the scope and the cost in writing before any drawing starts.'] },
    ],
    faq: [
      ['What are an interior designer’s fees in Jaipur?', 'It depends on the area, the number of rooms and whether you need drawings only or site work too. Ask for a written scope before you compare two prices, because they rarely include the same things.'],
      ['When should I call a designer for a new flat?', 'Before the electrician starts. Moving a switch on a drawing costs nothing; moving it after plaster costs money and dust.'],
      ['Can I use my old furniture?', 'Yes. Send its measurements with the floor plan. Solid timber pieces are often worth polishing or covering again.'],
    ],
  },
  {
    path: '/modular-kitchen-jaipur', label: 'Modular kitchen in Jaipur', topic: 'kitchens',
    title: 'Modular Kitchen in Jaipur: Design and Price Guide', description: 'Modular kitchen design in Jaipur: straight, L, U, parallel and island layouts, the right heights and materials, and what decides the price.',
    h1: 'Modular kitchen in Jaipur', lead: 'A kitchen measured to your walls and your height, in materials that can take heat, oil and hard water.', ask: 'a modular kitchen in Jaipur',
    image: { src: 'work-kitchen-2', alt: 'L-shaped counter with a black sink, taupe cabinets and glass-fronted wall units' },
    parts: [
      { h: 'Choose the layout by the room', p: ['The room usually decides the layout. Measure it before you fall for a photograph.'], list: ['Straight: one wall, for studios and open rooms', 'L-shaped: one corner, comfortable in most flats', 'Parallel: two runs with about 100 to 120 cm between them', 'U-shaped: the most counter, for rooms at least 240 cm wide', 'Island: only when 90 cm or more stays free on every side'] },
      { h: 'Materials for a Jaipur kitchen', p: ['Water in many parts of the city is hard. It leaves white marks on dark, polished counters and on black taps, so lighter stone and brushed fittings look clean for longer.', 'Granite and quartz both suit daily Indian cooking. Marble is beautiful but stains with haldi and lemon; keep it for the splashback or a baking corner. Under the sink, ask for boiling-water-proof plywood.'] },
      { h: 'What decides the price', p: ['Kitchens are quoted by the running foot or by the square foot of cabinet front. Ask which one, and whether the counter, chimney, tiles and taps are included. Then compare these.'], list: ['Cabinet board and its grade', 'Shutter finish: laminate, acrylic, lacquer or veneer', 'Hardware: number of drawers, tall units and corner fittings', 'Counter stone and its edge', 'Chimney, hob and built-in appliances'] },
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
    title: 'Villa Interior Designer in Jaipur | Aakansha', description: 'Villa and independent house interiors in Jaipur. Stairs, double-height rooms, courtyards, stone, lighting and furniture planned as one home.',
    h1: 'Villa interior design in Jaipur', lead: 'A large house needs a few strong ideas, carried through from the gate to the terrace.', ask: 'villa interior design in Jaipur',
    image: { src: 'work-hall', alt: 'Double-height hall with pink stone columns, carved railings, a ring chandelier and pale sofas' },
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
  {
    path: '/interior-design-cost-jaipur', label: 'Interior design cost in Jaipur', topic: 'planning-and-budget',
    title: 'Interior Design Cost in Jaipur: How Prices Work', description: 'What decides interior designer fees and the price of a 2 or 3 BHK interior in Jaipur, how quotes are measured, and what to check before you pay an advance.',
    h1: 'Interior design cost in Jaipur', lead: 'Why two quotes for the same flat can be lakhs apart, and how to read them.', ask: 'the cost of interiors for my home in Jaipur',
    image: { src: 'svc-planning', alt: 'Architectural drawings with pencils and a ruler' },
    parts: [
      { h: 'Two separate costs', p: ['There is the designer’s fee, and there is the work itself: carpentry, stone, electrical, paint and furniture. Ask for them on separate lines. When someone says the design is free, its cost is usually inside the carpentry rate.'] },
      { h: 'How designers charge', p: ['You will hear one of these four in Jaipur.'], list: ['A rate per square foot of the home', 'A fixed fee for drawings', 'A percentage of the total work', 'A turnkey price that includes everything'] },
      { h: 'What moves the price of a 2 or 3 BHK', p: ['Bedrooms are not the real measure. Carpentry is, so count wardrobes, kitchen units, beds and panelling first.'], list: ['Square feet of wardrobe and cabinet fronts', 'Plywood grade and the finish on it', 'False ceiling: whole house or two rooms', 'New flooring, or keeping the builder’s tiles', 'Air conditioning and rewiring', 'Loose furniture, curtains and lights, which many quotes leave out'] },
      { h: 'Reading a quote', p: ['Each item needs a size, a material, a brand and a rate. “Wardrobe, premium quality” tells you nothing. “Wardrobe, 7 by 8 feet, BWR ply, 1 mm laminate, soft-close hinges” can be compared.', 'Tie payments to finished stages, and keep a tenth of the budget aside. Old walls always hide something.'] },
      { h: 'Where to spend and where to save', p: ['Spend on plywood, hinges, wiring and waterproofing. You cannot change them later without breaking things. Save on wall panels, decorative ceilings and anything you saw only in a photograph.'] },
    ],
    faq: [
      ['What will my 3 BHK cost?', 'Nobody can say honestly without the floor plan and a list of what you need. Send both on WhatsApp. If you have a limit, say it at the start and the design can be cut to fit.'],
      ['Is turnkey cheaper?', 'Rarely cheaper, usually simpler. You pay for one person to be responsible for everybody’s mistakes.'],
      ['Can I do the interiors in parts?', 'Yes. Finish wiring, kitchen, wardrobes and bathrooms before moving in. The rest can follow over a year.'],
    ],
  },
  {
    path: '/office-interior-designer-jaipur', label: 'Office interiors in Jaipur', topic: 'villas-and-shops',
    title: 'Office Interior Designer in Jaipur | Aakansha', description: 'Office, clinic, showroom and studio interiors in Jaipur. Seating plans, meeting rooms, lighting, sound and storage planned before the furniture is ordered.',
    h1: 'Office interior designer in Jaipur', lead: 'Offices, clinics, studios and showrooms where people can hear, see and find things.', ask: 'office interiors in Jaipur',
    image: { src: 'com-wide', alt: 'Lobby with timber walls and designer furniture' },
    parts: [
      { h: 'Count people before desks', p: ['How many come in on your busiest day, and how many are on calls at once? Those two numbers decide the plan. Many offices have too many desks and nowhere to make a phone call.'] },
      { h: 'What we plan first', p: ['These are difficult to change after handover.'], list: ['Power and data points at every seat', 'Air conditioning zones, so one corner does not freeze', 'A small closed room for calls', 'Pantry, server and store, kept off the main floor', 'Where visitors wait and what they see'] },
      { h: 'Heat, glare and noise', p: ['West-facing glass is common in newer Jaipur buildings, and it makes screens unreadable after lunch. Blinds or film come before furniture. For noise, carpet tiles, curtains and a few fabric panels do more than glass partitions.'] },
      { h: 'Shops and showrooms', p: ['A jewellery or textile showroom depends on light. Colours should look the same inside as they do on the street, so we choose lamps by their colour accuracy, then place the counters.'] },
    ],
    faq: [
      ['Can work happen while the office runs?', 'Yes, floor by floor or at night. It takes longer, so decide this before you ask for a price.'],
      ['How much space does each person need?', 'Around 50 to 70 square feet each, including passages and meeting space, is a comfortable starting point.'],
      ['Do you design clinics?', 'Yes. Clinics need washable surfaces, a private consulting room and a waiting area that does not face the treatment door.'],
    ],
  },
  {
    path: '/modular-wardrobe-jaipur', label: 'Modular wardrobes in Jaipur', topic: 'bedrooms',
    title: 'Modular Wardrobe in Jaipur | Sizes, Doors, Finish', description: 'Modular wardrobe design in Jaipur: sliding or hinged doors, correct depth and heights, lofts, saree and quilt storage, and finishes that hide dust.',
    h1: 'Modular wardrobes in Jaipur', lead: 'Built around what you own: sarees, suits, quilts, suitcases and the things nobody has a place for.', ask: 'a modular wardrobe in Jaipur',
    image: { src: 'sig-wardrobe', alt: 'Walk-in wardrobe with a mirror and a stool' },
    parts: [
      { h: 'Measure your clothes', p: ['Before you look at finishes, count. How much hangs long, how much hangs short, how much is folded? Most wardrobes fail because they are divided equally and nobody’s clothes are.'] },
      { h: 'Sizes that work', p: ['Use these as a starting point.'], list: ['Depth: 24 inches for hinged doors, about 27 for sliding', 'Long hanging: 60 to 64 inches for sarees on hangers, dresses and coats', 'Short hanging: 40 inches, so two rails fit one above the other', 'Shelves: 12 to 14 inches apart, or piles fall over', 'Loft: to the ceiling, for quilts and suitcases'] },
      { h: 'Sliding or hinged', p: ['Hinged doors let you see everything and cost less to repair. Choose sliding when there is less than about 30 inches between the bed and the wardrobe. The tracks collect dust here, so ask for a lower track that can be vacuumed.'] },
      { h: 'Finishes and dust', p: ['Matt laminate in a middle tone is the easiest to live with. Dark gloss shows every fingerprint and the dust of a single day. If you like glass, use fluted or tinted glass on one door, not all of them.'] },
    ],
    faq: [
      ['Plywood or MDF?', 'BWR-grade plywood for the body, since it holds screws better and copes with the monsoon. MDF is fine for painted or grooved shutters.'],
      ['Is aluminium or PVC a good idea?', 'Both resist termites and damp, so they suit a utility or a ground-floor store. In a bedroom most people prefer the feel of laminate on ply.'],
      ['Can the wardrobe go on an outside wall?', 'Yes, if the wall is dry. Leave a small gap behind it and check for damp first.'],
    ],
  },
  {
    path: '/interior-designer-bhilwara', label: 'Interior designer in Bhilwara', topic: 'planning-and-budget', city: 'Bhilwara',
    title: 'Bhilwara Interiors | Interior Designer Aakansha', description: 'Bhilwara interiors by Aakansha, interior designer for homes, bungalows, flats, textile showrooms and offices. Send your floor plan on WhatsApp to begin.',
    h1: 'Interior designer in Bhilwara', lead: 'Houses, showrooms and offices in the textile city, planned on paper before anyone starts cutting wood.', ask: 'interior design in Bhilwara',
    image: { src: 'sig-living', alt: 'Living room with a cream sofa and low tables' },
    parts: [
      { h: 'Bhilwara interiors for homes on their own plots', p: ['Many families in Bhilwara build their own house and share it between two or three generations. The hard part is rarely the decoration. It is giving everyone privacy under one roof.'], list: ['A ground-floor bedroom and full bathroom for parents', 'A sitting room for visitors, away from the family lounge', 'A wardrobe plan for each couple', 'One big kitchen with a separate wash area'] },
      { h: 'Made in this district', p: ['Bhilwara is known across India for its fabric, so curtains, bedding and upholstery can start with cloth made nearby. The district also has two things few cities can claim: sandstone from Bijolia, and phad, the long painted scrolls of Shahpura.', 'A framed phad panel on one plain wall gives a hall more character than any ready-made wallpaper.'] },
      { h: 'Showroom and office interiors in Bhilwara', p: ['Fabric has to be seen in the right light. We plan showrooms around colour-accurate lamps, wide tables where a full width can be opened, and deep shelves that keep rolls off the floor. For offices beside a mill, dust and sound come first.'] },
      { h: 'Working from a distance', p: ['Much of the design can be settled on WhatsApp and video: floor plan, photographs, layouts and samples. Site visits are fixed in advance and written into the scope, so you know how many there will be and what they cost.'] },
    ],
    faq: [
      ['Do you take small jobs in Bhilwara?', 'A single room can be done as a drawing with a materials list, which your own carpenter follows. That avoids travel cost.'],
      ['Can my local carpenter do the work?', 'Yes, if he is happy to work from drawings. We mark every size and ask for one sample shutter before the rest is made.'],
      ['What should I send first?', 'The floor plan, a short video walking through the house, and the date you want to move in.'],
    ],
  },
  {
    path: '/modular-kitchen-bhilwara', label: 'Modular kitchen in Bhilwara', topic: 'kitchens', city: 'Bhilwara',
    title: 'Modular Kitchen in Bhilwara | Design by Aakansha', description: 'Modular kitchen design in Bhilwara for large family kitchens: layouts, granite counters, storage for grains and steel, wash areas and what to ask a carpenter.',
    h1: 'Modular kitchen in Bhilwara', lead: 'For families who cook fresh twice a day, store grain by the sack and still want a clear counter.', ask: 'a modular kitchen in Bhilwara',
    image: { src: 'work-kitchen-1', alt: 'Taupe modular kitchen with a hob between two windows, a chimney and a lit marble-look wall' },
    parts: [
      { h: 'Begin with how much you store', p: ['A year’s wheat, papad, pickle jars and the big vessels for functions need a real place. If nobody asks about them, they end up on the counter.'], list: ['A ventilated store or tall unit for grain drums', 'One deep drawer for tava, kadhai and cooker', 'A high shelf for vessels used twice a year', 'A stone slab near the floor for a heavy grinder'] },
      { h: 'Two people, one kitchen', p: ['In a joint family two or three people cook together. Keep 4 feet between counters, and place the sink away from the hob so the person washing is not in the way of the person making rotis.'] },
      { h: 'Factory-made or carpenter-made', p: ['Factory cabinets have cleaner edges and arrive finished. A good local carpenter costs less and can fit an uneven wall. In both cases ask for boiling-water-proof ply near the sink, branded hinges, and edge tape on all four sides, including the ones you cannot see.'] },
      { h: 'Heat and smoke', p: ['Tadka in May is hard work. A chimney ducted straight outside, a window opposite the door and an exhaust fan placed high do more than any expensive finish.'] },
    ],
    faq: [
      ['Should the kitchen be open to the hall?', 'For daily frying, a sliding glass door is the safer choice. Open it when you are serving, close it when you are cooking.'],
      ['How much counter does a big family need?', 'Try for 14 to 18 feet in total, with one clear stretch of 4 feet for rolling and cutting.'],
      ['Can I keep my old granite?', 'Often, yes. If it is not cracked, new cabinets can be built below it. Check the height first.'],
    ],
  },
  {
    path: '/best-interior-designer-jaipur-bhilwara', label: 'How to choose the best interior designer', topic: 'planning-and-budget', guide: true,
    title: 'Best Interiors in Jaipur and Bhilwara: How to Choose', description: 'Looking for the best interior designer in Jaipur or Bhilwara? Check these things before you pay: past work, written scope, materials, visits and payment stages.',
    h1: 'Best interiors in Jaipur and Bhilwara: how to choose a designer', lead: 'Everyone says they are the best. These are the checks that show who is right for your home, and they apply to us as well.', ask: 'choosing an interior designer for my home',
    image: { src: 'sig-dining', alt: 'Dining room with a long table and pendant light' },
    parts: [
      { h: 'Best for whom?', p: ['A designer who is perfect for a hotel may be wrong for a 2 BHK. Look for someone who has worked at your size and budget, and who asks how you live before showing you pictures.', 'If the first meeting is all about colours and nobody asks who cooks or who wakes up early, keep looking.'] },
      { h: 'Five things to check', p: ['None of these needs special knowledge.'], list: ['Photographs of finished rooms, not only computer pictures', 'One past client you can phone', 'A sample quote, to see how much detail it gives', 'Who will visit the site, and how often', 'How they reply when you say a price is too high'] },
      { h: 'Read the quote slowly', p: ['Two prices can only be compared when they include the same things. The cheaper one often leaves something out.'], list: ['Plywood grade and brand, written by name', 'Hinges and drawer channels, by brand', 'Whether paint, lights, transport and GST are included', 'What happens if you change your mind midway'] },
      { h: 'Pay in stages', p: ['Link every payment to work you can see: drawings approved, material on site, cabinets fixed, final cleaning. Keep a part until the small faults are repaired. Be careful with anyone who wants most of the money at the start.'] },
      { h: 'Interiors in Jaipur and interiors in Bhilwara', p: ['In Jaipur there are more studios and showrooms, so take your time and meet three. In Bhilwara the choice is smaller, and many families work with a designer from another city. Then settle the number of visits, the travel cost and who watches the carpenter on other days.'] },
    ],
    faq: [
      ['Who is the best interior designer in Jaipur?', 'There is no single answer, and no official list. Compare three designers on finished work, a detailed quote and what past clients say, then choose the one who understood your home.'],
      ['What do the best interiors have in common?', 'They are easy to live in. Doors open fully, switches are where your hand goes, storage fits what you own, and the rooms still look good after two years of daily use.'],
      ['Are online ratings enough?', 'They help, but read the words and not only the stars. Reviews that mention the kind of work, the time taken and how problems were solved tell you the most.'],
      ['Is the most expensive designer the best?', 'Not always. A higher price can mean better materials or simply a bigger office. Ask what the extra money buys.'],
    ],
  },
  {
    path: '/best-interior-designer', label: 'Best interior designer', topic: 'planning-and-budget', guide: true,
    title: 'Best Interior Designer: How to Find Yours | Aakansha', description: 'How to find the best interior designer for your home: write a short brief, compare three designers on the same questions and notice the warning signs early.',
    h1: 'Best interior designer: how to find yours', lead: 'The best designer for your cousin’s house may be wrong for yours. Here is how to work out who suits your home.', ask: 'finding the right interior designer',
    image: { src: 'svc-residential', alt: 'Beige sofa with dark cushions below a large abstract painting' },
    parts: [
      { h: 'Write one page before you call anyone', p: ['Designers can only be compared when they all answer the same question. Put these on a single page and send it to each of them.'], list: ['Who lives in the home, with ages', 'Three things that annoy you about it today', 'The furniture you are keeping', 'Your budget as a range, and your moving date'] },
      { h: 'What a good first reply looks like', p: ['It has questions in it. Someone who asks about your cooking, your parents’ knees or where the school bags land is already designing. A reply with only a price per square foot is selling material.'] },
      { h: 'Designer, contractor or modular company?', p: ['A designer plans and draws. A contractor builds. A modular company sells its own cabinets. Some firms do all three, which is easy for you, but ask who will speak up when the cheaper choice is the wrong one.'] },
      { h: 'Copy this message', p: ['Change the details and send the same words to all three designers.', '“We are a family of four moving into a 3 BHK of about 1,400 square feet in August. My mother uses a walking stick. We cook twice a day and need space for a sewing machine. We are keeping our dining table. Please tell us what you would plan first, how you charge, and what is not included.”', 'Put the replies side by side. The gaps show up quickly.'] },
      { h: 'Signs to walk away', p: ['Any one of these is worth a direct question. Two together are enough to stop.'], list: ['A discount that ends tonight', 'No drawings before the advance', 'Photographs that also appear on other websites', 'Nothing in writing about delays'] },
    ],
    faq: [
      ['How many designers should I meet?', 'Three is enough. After that the ideas repeat and the decision gets harder.'],
      ['Is Aakansha the best interior designer?', 'That is for you to judge. Send the same page to us and to two others, then compare the replies.'],
      ['Do I need a designer for a small home?', 'Small homes gain the most from planning, because every wrong cupboard takes away walking space. A single consultation may be all you need.'],
    ],
  },
  {
    path: '/best-interior-designer-in-bhilwara', label: 'Best interior designer in Bhilwara', topic: 'planning-and-budget', city: 'Bhilwara', guide: true,
    title: 'Best Interior Designer in Bhilwara | Aakansha', description: 'Searching for the best interior designer in Bhilwara? What to ask about site visits, carpenters, house plans and showrooms before you choose anyone.',
    h1: 'Best interior designer in Bhilwara: what to ask', lead: 'In a smaller city people choose by recommendation. That is a good start. These questions do the rest.', ask: 'choosing an interior designer in Bhilwara',
    image: { src: 'svc-furniture', alt: 'Hands marking a piece of timber with a pencil' },
    parts: [
      { h: 'Go and see a finished house', p: ['A recommendation means more after you have stood inside the work. Visit a home that is at least two years old. Open the kitchen drawers, look at the edges near the sink and ask the family what they would change.'] },
      { h: 'Ask who stands on site', p: ['The drawing may be perfect and the carpenter may still guess. Settle this before the first sheet of plywood is cut.'], list: ['How many visits are included, and at which stages', 'Who answers the carpenter’s questions on other days', 'Whether every drawing carries sizes in the units your carpenter uses', 'Who pays when something is made wrongly'] },
      { h: 'Plan for the whole family', p: ['Many houses here are shared by parents, sons and grandchildren. Ask the designer to draw one ordinary morning: who bathes first, where tea is made, where the scooter keys go and who needs quiet. If two people keep crossing in the same narrow passage, the plan needs another try.'] },
      { h: 'If the house is still being built', p: ['Choose the designer before the roof is cast. Fan hooks, concealed lights and drain positions are simple to move at that stage. A designer who asks for the structural drawing first is thinking in the right order.'] },
      { h: 'If it is a cloth showroom', p: ['Ask to see a shop, not a bedroom. Showing fabric needs true colour under the lamps, tables wide enough to open a full width, and a billing counter that does not block the door at wedding time.'] },
    ],
    faq: [
      ['Should the designer be from Bhilwara?', 'It helps with quick visits, but it is not a rule. Drawings, replies and a fixed visit plan matter more than the address.'],
      ['Does Aakansha work in Bhilwara?', 'Yes, on homes, kitchens, shops and offices. Visits are agreed and written down before the work begins.'],
      ['Can I use my family’s own carpenter?', 'Usually, yes. Ask the designer to approve one sample drawer or shutter from him before the full order.'],
    ],
  },
  {
    path: '/best-interior-designer-in-jaipur', label: 'Best interior designer in Jaipur', topic: 'planning-and-budget', guide: true,
    title: 'Best Interior Designer in Jaipur | Aakansha', description: 'Searching for the best interior designer in Jaipur? How to shortlist from hundreds of names, compare studios fairly and test one with a small paid task.',
    h1: 'Best interior designer in Jaipur: how to shortlist', lead: 'Jaipur has more designers than anyone can meet. Here is a way to get from a long list to one name.', ask: 'choosing an interior designer in Jaipur',
    image: { src: 'svc-apartment', alt: 'Apartment living room with simple furniture' },
    parts: [
      { h: 'Cut the list in one evening', p: ['Save ten names, then remove quickly.'], list: ['Remove anyone who shows no home of your size', 'Remove anyone whose every room looks the same', 'Remove anyone who will not say how they charge', 'Message the three who are left'] },
      { h: 'Know how each one charges', p: ['Some designers take a fixed fee, some charge by area and some take a share of the total spend. None of these is wrong. With a share of the spend, ask how you will be shown cheaper choices.'] },
      { h: 'Try a small task first', p: ['Pay for one room’s layout before signing for the whole home. In a week or two you will know if they listen, keep dates and explain their reasons. It costs far less than changing designers halfway.'] },
      { h: 'Make three quotes comparable', p: ['Quotes from three studios rarely list the same things. Ask each one to fill in the same lines.'], list: ['Design fee, and how many changes it covers', 'Plywood grade, laminate or veneer, and hardware brand', 'Electrical, plumbing, false ceiling and paint: included or not', 'Transport, lift charges and cleaning', 'GST, shown separately'] },
      { h: 'Test their knowledge of the city', p: ['Ask what they would do with a west-facing bedroom in May, or a balcony that fills with dust after a storm. Someone who works here will talk about curtain lining, outside shade and floors that can be mopped.'] },
    ],
    faq: [
      ['Who is number one in Jaipur?', 'Nobody can say so honestly, since there is no official ranking. Lists that name one are often advertising.'],
      ['Is a big studio safer than a small one?', 'A big studio has more people, while a small one often gives you the designer directly. Ask who will draw your home and get that name in writing.'],
      ['Can I ask Aakansha to be one of the three?', 'Yes. Send your floor plan on WhatsApp and compare our questions with everyone else’s.'],
    ],
  },
  {
    path: '/aakansha-interiors', label: 'Aakansha Interiors', topic: 'planning-and-budget', guide: true,
    title: 'Aakansha Interiors | Jaipur and Bhilwara', description: 'Aakansha Interiors is the interior design studio of Aakansha, for homes, villas, kitchens and shops in Jaipur and Bhilwara. This is the official website.',
    h1: 'Aakansha Interiors', lead: 'The interior design studio of Aakansha, working in Jaipur and Bhilwara. This is the official website.', ask: 'a project with Aakansha Interiors',
    image: { src: 'work-dining', alt: 'Dining table for eight on patterned tiles beside a curved staircase, under a balcony with pink railings' },
    parts: [
      { h: 'What the studio does', p: ['Aakansha Interiors plans rooms from the inside out: how you move, what you store and where the light falls. Colours and furniture follow.'], list: ['Homes, flats and villas', 'Modular kitchens and wardrobes', 'Shops, showrooms and offices', 'Single rooms and one-time advice on a plan'] },
      { h: 'Where we work', p: ['Jaipur and Bhilwara, both in Rajasthan. If your home is in another town, send a message first and ask. The answer depends on the size of the work and the travel.'] },
      { h: 'How to reach us', p: ['There is one number, on WhatsApp: 81144 94117. Every button on this website opens the same chat. Send your floor plan or a few photographs, and say when you would like to move in.'] },
      { h: 'Finding the right Aakansha', p: ['Aakansha is a common name and other businesses use it too. If you were given our name by a friend, check the WhatsApp number above before you pay anyone.'] },
    ],
    faq: [
      ['Is it Aakansha Interior or Aakansha Interiors?', 'Both are used. The studio signs as Aakansha, and people search for it as Aakansha Interior, Aakansha Interiors or Akansha Interiors.'],
      ['Can I ask for only one room?', 'Yes. Say which room it is and send its length, width and height.'],
    ],
  },
  {
    path: '/aakansha-interiors-bhilwara', label: 'Aakansha Interiors Bhilwara', topic: 'planning-and-budget', city: 'Bhilwara',
    title: 'Aakansha Interiors Bhilwara | Homes and Shops', description: 'Aakansha Interiors in Bhilwara: family houses, flats, modular kitchens and cloth showrooms. See what we take on here, how visits work and what to send first.',
    h1: 'Aakansha Interiors, Bhilwara', lead: 'Interior design for Bhilwara’s family houses, flats and cloth showrooms, by the studio of Aakansha.', ask: 'a project with Aakansha Interiors in Bhilwara',
    image: { src: 'work-leaf', alt: 'Living room with a lit palm leaf wallpaper, cream sofa, marble-top dining table and wall-mounted television' },
    parts: [
      { h: 'What people in Bhilwara can ask us for', p: ['A complete house, or only the part that is troubling you.'], list: ['A new house, planned while the walls are still going up', 'A kitchen or a set of wardrobes in a home you already live in', 'A showroom or office for a textile business', 'A second opinion on a plan from your builder'] },
      { h: 'Call before the wiring starts', p: ['On an independent house the owner, the contractor and the electrician often decide things on the same morning. Mark the beds, the television and the kitchen counter on the plan before that day. Switches and drains then land in the right place, and nobody has to cut fresh plaster.'] },
      { h: 'How a Bhilwara project runs', p: ['The plan, layouts and colours are settled on WhatsApp and by video. Visits are agreed before the work begins, with their number and cost written in the scope. Your own contractor and carpenter can build from the drawings.'] },
      { h: 'Summer, dust and hard water', p: ['Three things wear out a house here. Keep dark polished floors away from the main door, because they show every footprint. Choose taps and shower glass that are easy to wipe, since hard water leaves white marks. Shade west windows from the outside if you can.'] },
    ],
    faq: [
      ['Is this the same studio as Aakansha Interiors in Jaipur?', 'Yes. It is one studio with one WhatsApp number, 81144 94117, and it takes work in both cities.'],
      ['Do you work in towns near Bhilwara?', 'Send the name of the town and the size of the work. We will tell you if the travel makes sense before you spend anything.'],
    ],
  },
  {
    path: '/aakansha-interiors-jaipur', label: 'Aakansha Interiors Jaipur', topic: 'planning-and-budget',
    title: 'Aakansha Interiors Jaipur | Flats, Villas, Kitchens', description: 'Aakansha Interiors in Jaipur: flats, builder floors, villas, modular kitchens and offices. How we plan around society rules, old walls and your moving date.',
    h1: 'Aakansha Interiors, Jaipur', lead: 'Interior design for Jaipur’s flats, builder floors and villas, by the studio of Aakansha.', ask: 'a project with Aakansha Interiors in Jaipur',
    image: { src: 'work-stone', alt: 'Living room with a lit stone panel, brown corner sofa, green abstract painting and round white tables' },
    parts: [
      { h: 'Flats and builder floors', p: ['A new flat usually arrives with bare walls, one light point in the middle of each ceiling and very little storage. We begin with those gaps.'], list: ['Wardrobes and lofts measured to the real wall, not to the brochure', 'A kitchen planned around the sink, hob and fridge you will use', 'Light where you read, cook and dress', 'A place for shoes, the washing machine and the inverter'] },
      { h: 'Check the society rules first', p: ['Many apartment buildings fix the hours for drilling, the lift for material and a deposit before work starts. Ask the office for these in writing. A plan that ignores them can lose days in the very first week.'] },
      { h: 'Older houses in the city', p: ['Thick walls, high ceilings and small windows are worth keeping. We look for damp and old wiring before choosing a single colour, then use pale walls and lamps at eye level to bring the light down to where people sit.'] },
      { h: 'Tell us your moving date', p: ['Work backwards from the day you want to sleep there. Drawings come first, then civil and electrical work, then cabinets, paint and curtains. If the date is too close, we will say which rooms can be ready and which should wait.'] },
    ],
    faq: [
      ['How do I know I am talking to the right Aakansha Interiors in Jaipur?', 'Other businesses in the city have similar names. Ours uses one WhatsApp number, 81144 94117, and every button on this website opens that chat.'],
      ['Do you also work outside Jaipur?', 'Yes, in Bhilwara. That city has its own page on this website.'],
    ],
  },
  {
    path: '/best-interiors-near-me', label: 'Best interiors near me', topic: 'planning-and-budget', guide: true,
    title: 'Best Interiors Near Me in Jaipur and Bhilwara | Aakansha', description: 'Searching for the best interiors near me in Jaipur or Bhilwara? See when a nearby designer matters, what can be done on WhatsApp and what to ask first.',
    h1: 'Best interiors near me, in Jaipur and Bhilwara', lead: 'A nearby designer helps on some days and makes no difference on others. Here is how to tell.', ask: 'an interior designer near my area',
    image: { src: 'svc-consult', alt: 'Hand holding a fan of material samples over a sketchbook' },
    parts: [
      { h: 'When near really matters', p: ['Four visits are worth a designer standing in your home.'], list: ['The first measuring', 'Marking switches, pipes and lights on the wall', 'The day the cabinets arrive', 'The last check before you pay the final amount'] },
      { h: 'When it does not', p: ['Layouts, drawings, colour choices and quotes can all be settled by message and video. A designer twenty minutes away who never sends drawings is less useful than one across the city who does.'] },
      { h: 'Say where you are', p: ['Send your area, not only the city. Traffic, lift timings and society rules decide how the work is planned. In Jaipur a flat in Mansarovar and an old house inside the walled city need very different days on site.'] },
      { h: 'Search results need a second look', p: ['Near me results are often ordered by distance and by advertising. Open the photographs, read the longest reviews, then message two or three designers with the same question. The quality of the reply tells you a lot.'] },
    ],
    faq: [
      ['Do I have to visit an office?', 'No. Start on WhatsApp with a floor plan. A site visit is fixed once the work is clear.'],
      ['Is there a charge for the first message?', 'No, a message costs nothing. Ask about fees for visits and drawings before you agree to them.'],
    ],
  },
  {
    path: '/home-decoration', label: 'Home decoration', topic: 'colour',
    title: 'Home Decoration in Jaipur and Bhilwara | Aakansha', description: 'Home decoration without breaking walls: curtains, lamps, rugs, colour, art and plants for flats and houses in Jaipur and Bhilwara, and the order to buy them in.',
    h1: 'Home decoration in Jaipur and Bhilwara', lead: 'For homes that are already built and only need to feel finished. No broken walls and no dust.', ask: 'home decoration',
    image: { src: 'work-mural-2', alt: 'Side view of the bedroom with two lit wall niches, tall plants and layered curtains' },
    parts: [
      { h: 'Decoration or interior design?', p: ['Interior design changes walls, wiring and cabinets. Decoration works with what is there: cloth, light, colour, furniture and art. It takes days and not months, and most of it can move with you.'] },
      { h: 'Buy in this order', p: ['The big things set the mood. Small things cannot repair it.'], list: ['Curtains, hung high and wide', 'Two or three lamps with warm bulbs', 'A rug that reaches under the sofa', 'Paint on one wall', 'Art and plants at the end'] },
      { h: 'Made around here', p: ['Block prints from Sanganer and Bagru, blue pottery from Jaipur and phad painting from the Bhilwara district are all made close by. Use one as the main piece in a room. Three together begin to look like a shop.'] },
      { h: 'For festivals and weddings', p: ['Keep the room plain and change the layer on top: cushion covers, a runner, flowers and lights. Pack each set in its own box and next year takes one evening.'] },
    ],
    faq: [
      ['Can one room be decorated at a time?', 'Yes, and it is the better way. Finish the hall first, since you will use it and see it most.'],
      ['What should I send?', 'A photograph from each corner in daylight, one at night, and the size of the room.'],
    ],
  },
  {
    path: '/villa-decoration', label: 'Villa decoration', topic: 'villas-and-shops',
    title: 'Villa Decoration Ideas for Rajasthan Homes | Aakansha', description: 'Villa decoration for large rooms: art size, rugs, lighting layers, double-height walls, courtyards and verandahs, planned for Rajasthan’s sun and dust.',
    h1: 'Villa decoration', lead: 'Big rooms swallow small things. Decorating a villa is mostly about getting the size right.', ask: 'villa decoration',
    image: { src: 'work-jali', alt: 'Sitting room with a carved pink jali arch, lit wall niches and an L-shaped cream sofa' },
    parts: [
      { h: 'Think in large pieces', p: ['A painting that filled a flat wall looks like a stamp in a villa hall. Choose one large work over nine small frames, and a rug that holds every seat of the sofa group.'] },
      { h: 'The double-height wall', p: ['Most people leave it empty or cover all of it. Do neither. Stop the decoration at about 9 feet, where the eye rests, and let light wash the wall above.'], list: ['One tall textile or stone panel', 'A hanging light with its lowest point above 7 feet', 'A way to reach the bulbs and clean the glass'] },
      { h: 'Verandah, courtyard and garden', p: ['These are rooms as well. Use stone, metal or treated cane, cushions that come inside, and large pots in groups of three. Keep fabric out of the direct western sun, because it fades in one summer.'] },
      { h: 'After sunset', p: ['Villas can look dark and empty at night. Light a tree, a niche and the steps before adding more ceiling lights. The house will look bigger and feel calmer.'] },
    ],
    faq: [
      ['How is this different from villa interior design?', 'Interior design covers layouts, wiring, bathrooms and built-in furniture. Decoration begins when those are done.'],
      ['Should every room match?', 'Repeat two materials through the house, such as one wood and one stone. Let the colours change from room to room.'],
    ],
  },
  ...roomPages,
]

/** The same pages in three lists, for the footer. */
export const pageGroups = [
  { name: 'Jaipur', pages: localPages.filter((l) => l.path.endsWith('-jaipur')) },
  { name: 'Bhilwara', pages: localPages.filter((l) => l.city === 'Bhilwara') },
  { name: 'Guides and more', pages: localPages.filter((l) => !l.city && !l.path.endsWith('-jaipur')) },
]
