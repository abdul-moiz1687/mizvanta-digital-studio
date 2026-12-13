# Mizvanta Digital Studio

Mizvanta Tech ki premium digital studio website. User ke words: "hero ka jesa mana bola ha wese hona chiaya structure boring na lga color esa hona chiaya jo premium and good looking lga and esa color yh designig na hoo jo hazar web ki jesa laga huma kuch alga premium sochana ha user acessibility bhi krni ha ui ux bhi acha hona chiaya ha ... ek dum sab buil na krna bethana pehla home page krna jitn hota ha woh kro sab ek sath build nhi krna h"

THIS REQUEST = DAY 1 ONLY: the Home page. Do not build Services, Work, About or Contact pages yet (nav links can exist; those pages come on later days). The full plan from the user's GPT chat is attached for context.

Locked:
- Brand: MIZVANTA TECH — "Digital experiences, built with purpose." A creative technology studio (Karachi) for websites, e-commerce and digital products. Not a typical agency site: no purple/blue gradients, 3D floating icons, generic animations. Style: cinematic + minimal + architectural + editorial, large typography, spacious sections, glass/metal/stone with soft lighting, subtle animation.
- Tech: React, TypeScript, Tailwind, Three.js, React Three Fiber (+ drei), GSAP + ScrollTrigger. Project inquiries use a TanStack Start server function with Lovable-managed Supabase storage and Resend email notifications. Build the room procedurally in Three.js (no Blender model).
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

## Project inquiries

The homepage inquiry form submits through a TanStack Start server function. The handler validates
the payload on the server, saves it to Supabase before attempting email delivery, and uses the
client-generated `submission_id` as an idempotency key. A success animation is shown only after
Supabase confirms the row is saved. If Resend is unavailable, the saved inquiry is retained and the
form reports that the email notification is delayed.

### Lovable-managed Supabase schema

The database is managed through Lovable. Ask Lovable to add this schema to the connected Supabase
project; do not add a repository migration. It is the complete table contract used by the server
handler:

```sql
create table if not exists public.project_inquiries (
  submission_id uuid primary key,
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254),
  project_type text not null check (char_length(project_type) between 2 and 120),
  message text not null check (char_length(message) between 20 and 4000),
  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sending', 'sent', 'failed')),
  notification_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.project_inquiries enable row level security;

revoke all on table public.project_inquiries from anon, authenticated;
grant all on table public.project_inquiries to service_role;
```

`submission_id` must remain unique (the primary key provides this); the server uses `on_conflict`
to make a retry with the same ID idempotent. Keep RLS enabled and do not create `anon` or
`authenticated` policies. The server requires service-role access to insert/read rows and update
notification status. Have Lovable verify the table and access grants are applied to the connected
project before testing.

### Lovable secrets

In the Lovable project's **Cloud → Secrets**, add these server-side values. If deploying outside
Lovable Cloud, configure the same names as server runtime secrets/environment variables in the
deployment platform. Do not use a `VITE_` prefix, put values in source control, or send them to
browser code.

| Variable | Value and where to get it |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL, from **Project Settings → API → Project URL**. |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase server/service-role secret from **Project Settings → API**. Use the service-role key (or a server secret key with service-role permissions), never the anon/publishable key. This key bypasses RLS and must remain server-only. |
| `RESEND_API_KEY` | A Resend API key from the Resend dashboard's **API Keys** page. Keep it server-only. |
| `RESEND_FROM_EMAIL` | The sender identity used in the notification's `from` field, formatted as `Mizvanta Tech <inquiries@your-verified-domain>`. It must use a domain verified in Resend. |

### Resend sender verification

In Resend, add and verify a domain you control, publish the DNS records Resend provides (including
SPF and DKIM), and wait until the domain is shown as verified. Set `RESEND_FROM_EMAIL` to an address
at that verified domain. Sending from `mizvantatech@gmail.com` is not assumed to be verified; the
notification is sent **to** `mizvantatech@gmail.com`, while the configured verified address is the
**from** identity. The submitter's address is set as `reply_to` so the notification can be answered
directly.

### Setup and verification status

After Lovable applies the schema and secrets, submit a real test inquiry and confirm the row appears
in `project_inquiries`, the notification arrives at `mizvantatech@gmail.com`, and
`notification_status` becomes `sent`. Automated tests cover validation, persistence-before-email,
idempotent retry, delayed email notification, form retry/data retention, and success only after the
server confirms the save. The repository test run, TypeScript check, and production build pass.

Live Supabase/Resend delivery has not been exercised from this repository because the Lovable-managed
schema and deployment secrets are not available in the local environment. An actual production test
therefore remains dependent on completing the setup above.
