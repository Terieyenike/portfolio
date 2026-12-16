# Phase 1: positioning and conversion

The site remains a static Astro 4 build on Vercel. The existing portrait, color tokens,
system fonts, and layouts are retained. No deployment is included in this phase.

## Editing content

- `src/data/site.ts`: positioning, inquiry doors, identity, and primary navigation.
- `src/content/projects/*.json`: validated `projects` data collection. Lower `order`
  appears first; the first three published entries appear on the homepage and résumé.
  `status: "draft"` excludes an entry from public lists. Unknown years and outcomes
  are `null`; `todo` records what needs confirming. Existing order is retained until
  the three most recent projects are confirmed.
- `src/data/talks.ts`: past talks, topics, formats, booking/media-kit links, and typed
  pending content. About and Résumé use the same past-talk records.
- `src/data/services.ts`: inquiry scopes, deliverables, and proposed process. Set the
  optional `startingAt` string only when a real starting price should be shown.
- `src/data/proof.ts`: existing collaborator logos and linked publications, plus
  typed pending numbers/testimonials. Pending entries never render. Only add real,
  approved proof with a supporting source/attribution.
- `src/data/contact.ts`: inquiry intent fields and draft-preparation messages.

## Email-only contact

Per the owner's decision, no form service is connected. JavaScript on `/contact/`
shows the selected intent's fields, validates input, and prepares a `mailto:` draft.
The visitor reviews and sends it in their email app. The page never claims delivery.
Audience size uses selectable ranges. Writing and speaking budgets have optional
minimum/maximum amounts and a currency selector (USD by default). The email and
plain-text draft both include formatted amounts plus the currency code, or
"To be discussed" when amounts are empty. Reversed ranges are rejected.

The page cannot observe sending or delivery in an external email app, so it retains
the input until the visitor selects "I’ve sent it — clear my details". This clears
all input, the draft text, and the prepared mailto link, then focuses the intent
selector. Nothing is stored by the site.
A plain-text draft and direct email link cover mail handlers that do not open or
truncate long URLs. Without JavaScript, only direct email is available; form controls
are disabled so their contents cannot be submitted to the static host.

The existing `workers/contact` backend is not used or deployed. No contact keys or
external service account are required. The draft honeypot is a local bot deterrent,
not a server-side spam filter.

## Metadata and verification

`/og/[slug].png` renders a 1200×630 image for each post at build time using Satori,
Inter (bundled font dependency), and Resvg. No remote font or image service is needed.
The browser keeps the existing system fonts. Local collaborator images are optimized
at build time. Partytown loads only when Google Analytics is configured; project
tags use the existing acid/ink colors for AA contrast in both themes. Person/WebSite/BlogPosting JSON-LD is
retained; Person's portrait no longer follows an article's OG image.

Run `npm run check`, `npm run lint`, and `npm run build`. Lint checks source,
Astro scripts, config, and the dormant Worker, excluding generated output/dependencies.
It permits existing untyped Astro props without weakening unused-variable checks.

## Real data still needed

1. Confirm the three latest projects and their order.
2. Confirm years for Track Trips, Smart Shopping List, Caption Image, File Organizer,
   SQL Notes, and Teri's Portfolio.
3. Supply factual outcomes for Track Trips, SQL Notes, and Teri's Portfolio.
4. Supply ThreadMiner's description, outcome, year, stack, links, and ordering. It is
   a hidden draft until ready.
5. Supply any additional approved speaking topics and abstracts.
6. Confirm speaking formats, durations, and remote/in-person availability.
7. Supply any additional past talks with event, date, and recording/event URL.
8. Supply verified numbers with labels and source URLs, if wanted.
9. Supply approved testimonials, names, attribution, and source URLs, if wanted.

The retained Waitlist App year (2023), existing outcomes, past talks, logos, and
publications come from the checkout. They have not been independently re-certified.

## Verified locally on 2026-12-15

- Lint and the build's Astro type check passed with zero diagnostics; 29 pages built.
- Mobile Lighthouse: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
  Measured CLS 0, LCP 1.5 s, total blocking time 20 ms. This is a local lab result,
  not a production field-performance guarantee.
- Checked the new inquiry doors, four intent states, required-field validation,
  email draft generation, truthful ready state, and manual-copy fallback.
- Checked mobile menu keyboard open/Escape/return-focus and skip-link navigation.
- Checked 375px layouts on Home, Speaking, Work with me, Contact, Projects, About,
  Résumé, Media kit, Blog, Topics, 404, and a post, plus desktop homepage composition.
  No horizontal overflow or console errors were captured in those checks.
- Verified eight 1200×630 PNGs and their post metadata/JSON-LD links, stable Person
  image, new sitemap URLs, and absence of TODO/draft content from public lists.

The npm install reported dependency advisories in the existing dependency tree.
A full dependency/security upgrade is not included in this phase; Astro remains 4.x.
No live email was sent, no form backend was connected, and nothing was deployed.
