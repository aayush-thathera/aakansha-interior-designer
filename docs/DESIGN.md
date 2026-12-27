# AAKANKSHA design system

**Idea: rooms are made of light.** Every page is quiet stone and paper; the photograph, and the way light falls on it, is the only spectacle. The hero is one real room moving from evening to day.

This direction wins over any single skill's house rules (hallmark, unslop, ui-ux-pro-max, hairline-motion and the studio study all fed it).

| Token | Value | Use |
|---|---|---|
| ivory | #F5F1E9 | page |
| champagne | #E8DFD2 | second surface |
| espresso | #28231F | text (13.6:1 on ivory) |
| taupe | #817568 | large text and rules only (about 4:1) |
| taupe-ink | #685D52 | small secondary text (over 5.5:1 on ivory) |
| gold | #B89A67 | hairlines on light; text only on dark |
| night | #1D1B19 | dark sections |

- **Type:** Cormorant Garamond for display (weight 400 to 500, tight leading), Manrope for reading. Sentence case. No tracked capitals except the wordmark.
- **Scale:** display 48 to 112, h2 38 to 72, h3 26 to 34, lead 19 to 22, body 16 to 17, small 14.
- **Space:** 4px base; sections 96 to 176px; gutter 20 to 64px; container 1440px, 12 columns.
- **Breakpoints:** 640, 768, 1024, 1280.
- **Image ratios:** 4:5 portrait, 3:2 landscape, 16:9 full width. Square corners everywhere.
- **Buttons:** solid (one per view), line, text link. 52px high; 48px minimum touch target.
- **Motion:** 180ms feedback, 320ms state, 900ms image reveal, once. Transform, opacity and clip-path only. Nothing is tied to scroll position. Reduced motion lands on the final state.
- **Signature:** light. Evening/day control in the hero, a raking light across the material samples, a lit threshold in the AA monogram.

## What the research gave us
Studied through Firecrawl and the browser: Vincent Van Duysen, Studioilse, Axel Vervoordt, Pierre Yovanovitch, Banda, Joseph Dirand. Principles kept: very few navigation words; one large image at a time with wide margins; captions small and factual; project pages led by photographs, text short; services described as a sequence from first sketch to handover. Nothing was copied.

21st.dev (searched by section; previews only, no code used): [Immersive full screen nav](https://21st.dev/@hyperiux/components/immersive-full-screen-nav) informed the large-type mobile menu, [Editorial service list](https://21st.dev/@ibrandify/components/editorial-service-list) the ruled service rows, [Slideshow](https://21st.dev/@youcefbnm/components/slideshow) the name-and-image pairing in Signature Spaces, [Line hover link](https://21st.dev/@rama/components/fancy-line-hover-link) the link underline.
