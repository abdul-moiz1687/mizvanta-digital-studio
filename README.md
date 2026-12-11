# Mizvanta Digital Studio

Mizvanta Tech ki premium digital studio website. User ke words: "hero ka jesa mana bola ha wese hona chiaya structure boring na lga color esa hona chiaya jo premium and good looking lga and esa color yh designig na hoo jo hazar web ki jesa laga huma kuch alga premium sochana ha user acessibility bhi krni ha ui ux bhi acha hona chiaya ha ... ek dum sab buil na krna bethana pehla home page krna jitn hota ha woh kro sab ek sath build nhi krna h"

THIS REQUEST = DAY 1 ONLY: the Home page. Do not build Services, Work, About or Contact pages yet (nav links can exist; those pages come on later days). The full plan from the user's GPT chat is attached for context.

Locked:
- Brand: MIZVANTA TECH — "Digital experiences, built with purpose." A creative technology studio (Karachi) for websites, e-commerce and digital products. Not a typical agency site: no purple/blue gradients, 3D floating icons, generic animations. Style: cinematic + minimal + architectural + editorial, large typography, spacious sections, glass/metal/stone with soft lighting, subtle animation.
- Tech: React, TypeScript, Tailwind, Three.js, React Three Fiber (+ drei), GSAP + ScrollTrigger. No backend for now. Build the room procedurally in Three.js (no Blender model).
- Colours "Obsidian Forest": Deep Forest #101A18 (main dark bg), Warm Ivory #F2F0E8 (light sections), Oxidized Copper #B77C5A (only important buttons, fine borders, highlights), Muted Sage #89998D (secondary). ~55% dark · 30% ivory · 10% copper · 5% sage.
- Fonts: Space Grotesk (headings) + DM Sans (body).
- 3D hero (user's own idea): a software-house room; user scrolls and the camera walks inside the whole software house environment, then the room tour ends and normal scrolling continues. Scenes: 1 entrance — "We create digital experiences." + scroll indicator; 2 camera enters, whole studio visible; 3 design zone (wireframes, UI boards) — "Think. Design. Create."; 4 development zone (desks, monitors with code/site previews) — "From idea to implementation."; 5 showcase wall with Firebite, Shop.Co, Applio; 6 exit into a light ivory section — "Have an idea? Let's build it." + "Start a Project" CTA. Pinned, scrubbed, roughly 4–5 screen lengths, not longer.
- Home sections after hero: Navigation (Logo, Work, Services, About, Contact) → Brand Statement → Selected Work (Firebite, Shop.Co, Applio as portfolio projects, not fake client work) → Services (5: Website Design & Development, E-commerce Development, Custom Web Applications, WordPress Development, SEO & Search Visibility) → Process (Discover → Design → Develop → Launch) → About Mizvanta → FAQ → Final CTA + Footer.
- Accessibility & UX: good contrast, full keyboard navigation, visible focus, "Skip intro" button on the hero, reduced-motion version, simplified room or static fallback on mobile, lazy-load the 3D scene with a static poster, all text as real HTML (not 3D text).
- SEO from the start: semantic structure with one H1, proper H2s, SEO-friendly title/meta description, Open Graph for the home page; natural Karachi web-development keywords, no keyword stuffing, no fake reviews or results.

Open: room furniture/detail, exact copy for brand statement, services blurbs, FAQ, project placeholder visuals (owner will replace with real screenshots), contact placeholders.

Build a real working home page, not a clickable prototype.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/15ea0ffe-76d9-4259-aeef-ebdddd5ab294).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
