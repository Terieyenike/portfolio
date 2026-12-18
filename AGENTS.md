# AGENTS.md: iamteri.tech

## Project
Personal site for Teri Eyenike (software engineer, developer advocate, technical writer).
Built with Astro (v4.x). Deployed at https://www.iamteri.tech.
Goal of the site: generate qualified inbound inquiries for (1) freelance technical writing,
(2) paid speaking, (3) full-time developer advocate / software engineering roles.

## Rules
- Never invent facts: no made-up metrics, testimonials, talks, clients, prices or dates.
  Where real data is needed, add a clearly marked TODO and a typed placeholder in the data file,
  and list every TODO in the final summary.
- Keep the existing visual language (colors, fonts, spacing tokens). Extend, don't redesign.
- Astro-first: ship zero JS by default; use islands (client:visible / client:idle) only where needed.
- Accessibility: semantic HTML, visible focus states, keyboard operable, WCAG AA contrast,
  honor prefers-reduced-motion. Every interactive visual needs a non-visual equivalent.
- Performance budget: Lighthouse mobile >= 95 on Performance, Accessibility, Best Practices, SEO
  for the homepage; no layout shift from new sections; lazy-load anything below the fold.
- Content lives in content collections or typed data files, not hardcoded in components.
- Secrets only via environment variables; document them in .env.example. Never commit keys.
- Work in small commits, one per logical change, with clear messages.
- Run the build, type check and lint before reporting any phase done.
- If something is ambiguous, ask instead of guessing.
