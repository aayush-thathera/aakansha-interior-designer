# AAKANSHA website

React, TypeScript, Vite, Tailwind CSS, Three.js with React Three Fiber, Framer Motion, Lucide.

```bash
npm install
npm run dev       # development, http://localhost:5180
npm run build     # type-check and production files in dist/
npm run preview   # serves dist/ on http://localhost:5181
npm run test      # functional checks (needs `npm run preview` running and Google Chrome)
npm run test:perf # scroll, frame and memory measurements
npm run test:optional # analytics consent, with a fake service
```

## Change the content
- **Contact details, social links, portrait, biography:** `src/data/site.ts`. Empty social links stay hidden.
- **Projects:** `src/data/projects.ts`. **Rooms, services, materials, process, testimonials:** `src/data/content.ts`.
- **Photographs:** list them in `tools/images.source.json`, then `node tools/images.mjs`. Sources and licences: `docs/IMAGE-CREDITS.md`.
- When real projects go in, also remove the "Sample project" labels in `ProjectCard.tsx`, `ProjectDetail.tsx` and `Projects.tsx`.

## Optional services (`.env.example`)
- **Enquiries:** every contact route opens WhatsApp on the number in `src/data/site.ts` (`whatsapp`). The form writes the message; the visitor presses send in WhatsApp.
- **Analytics:** set `VITE_POSTHOG_KEY` (public `phc_` key). Nothing loads until a visitor allows it. Events: `$pageview`, `project_viewed`, `project_gallery_opened`, `portfolio_filtered`, `service_opened`, `space_explored`, `contact_submitted`, `whatsapp_clicked`, `hero_light_changed`.

## The hero room
`tools/hero_scene.py` models the salon and path-traces its light in two passes (daylight, lamps). `tools/hero_grade.py` writes the web files. In the browser `src/scenes` puts that light on the real 3D geometry with standard PBR materials and mixes the passes live, so evening, day and lamps change without heavy calculation.
- Live 3D: screens from 1024px with a mouse, WebGL 2, no data saver, no reduced motion.
- Everyone else: traced stills of the same room, with no WebGL and no 3D download.
- Frames are drawn only while something moves; none when idle or off screen. Nothing reads the scroll position.

## Deploy
`npm run build`, then host `dist/` on any static host. All paths must fall back to `index.html` (`public/_redirects` for Netlify and Cloudflare Pages, `vercel.json` for Vercel are included).

## Search

- Live address: set once as `url` in `src/data/site.ts`. Titles, descriptions and structured data: `src/data/seo.ts`. Jaipur pages: `src/data/jaipur.ts`.
- Articles: `src/content/journal/*.md`. Start each with `=== address | title | room`.
- `npm run build` writes a finished HTML file for every address, `sitemap.xml` and `robots.txt`. `npm run test:seo` then checks them all.
- Sample projects are marked noindex. When real projects replace them, change `index: false` in `src/data/seo.ts`.
