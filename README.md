# Teri Eyenike Portfolio

A modern, world-class developer portfolio built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and Markdown.  
Showcasing projects, blog posts, and more — with a focus on accessibility, performance, and developer experience.

---

## ✨ Features

- **Astro** for fast, static site generation
- **Tailwind CSS** for utility-first, responsive styling
- **Markdown** for easy blog and content authoring
- **Dark mode** with smooth transitions
- **Responsive design** for all devices
- **SEO optimized** with meta tags and Open Graph
- **Accessible**: keyboard navigation, focus states, and ARIA labels
- **Microinteractions** and subtle animations
- **Social links** and “Buy Me a Coffee” support
- **Contact form** (customizable)
- **Tag system** for blog posts

---

## 🚀 Getting Started

### 1. **Clone the repository**

```bash
git clone https://github.com/terieyenike/portfolio.git
cd portfolio
```

### 2. **Install dependencies**

```bash
npm install
# or
yarn install
```

### 3. **Run the development server**

```bash
npm run dev
# or
yarn dev
```

Visit [http://localhost:4321](http://localhost:4321) to view your site.

---

## 🛠️ Project Structure

```
src/
  assets/         # Images, logos, and static assets
  components/     # Reusable UI components (e.g., PostItem)
  layouts/        # Layout components (BaseLayout, Header, Footer)
  pages/          # Astro pages (about, blog, contact, tags, etc.)
  content/        # Markdown blog posts
  utils/          # Utility functions (e.g., slugify)
public/           # Static files (robots.txt, favicon, etc.)
```

---

## 📝 Writing Blog Posts

- Add new posts in `src/content/blog/` as `.md` files.
- Use frontmatter for metadata:

```markdown
---
title: "My Awesome Post"
description: "A short summary of the post."
pubDate: 2025-06-04
image: "/assets/blog/cover.jpg"
tags: [astro, webdev]
readingTime: 4
---
```

---

### Optional FAQs

Add `faq` to a post's existing frontmatter to show expandable questions below
the article. Omit it (or use `faq: []`) to hide the entire FAQ section.

```yaml
faq:
  - question: "Who is this article for?"
    answer: "Developers looking for a practical introduction to the topic."
  - question: "Where should I start?"
    answer: |
      Start with the first example in the article.
      Then adapt it to your own project.
```

Questions and answers must be non-empty text. Answers support Markdown, including
links such as `[MCP docs](https://www.searchapi.io/integrations/mcp)`, emphasis,
and lists. Separate paragraphs with a blank line. Raw HTML is not rendered. Each question
starts collapsed. Opening a question automatically closes the previous answer;
clicking the open question closes it.

## ⚙️ Customization

- **Site settings:** Edit `src/consts.ts` for site title, description, and social links.
- **Branding:** Replace logo files in `src/assets/img/`.
- **Colors & styles:** Adjust Tailwind config or CSS as needed.
- **Contact page:** Writing, speaking, hiring, and general inquiries submit to Web3Forms without navigating away. A direct email link remains available.

### Connect the contact form

1. Create a free Web3Forms account/form at https://app.web3forms.com/ using the email address that should receive inquiries. Complete its email verification and copy the form access key.
2. Set `PUBLIC_WEB3FORMS_ACCESS_KEY` in your ignored `.env` file for local development. Restart Astro after changing it.
3. Before deploying, set the same variable in the hosting project's environment for the intended deployment (Preview for branch review; Production only when approved), then rebuild. This Astro site embeds the value at build time.
4. Submit an explicitly labeled test inquiry and confirm arrival in the recipient inbox, including spam. Reply should target the visitor's email address. Provider acceptance alone does not prove inbox delivery.

The Web3Forms access key is intentionally public and identifies the receiving form; it is not a secret API credential. Never use a private service API key here. No server, paid plan, or database is required. Without the access key, the online form stays disabled and the direct email link remains available.

The form uses a honeypot and Web3Forms' built-in filtering. The free plan has a monthly quota; check the provider dashboard if submissions stop. Requests never retry automatically. Failed or unconfirmed requests preserve visitor input; confirmed requests show an inline success message. No form details are persisted to browser storage. Submissions are processed by Web3Forms under its privacy policy: https://web3forms.com/privacy.

For browser submissions, send `FormData` without a manual `Content-Type` header. This lets the browser choose the multipart boundary and avoids a JSON CORS preflight. The request shares only the site origin as its cross-origin referrer, not the page path or query string. Development-only diagnostics include a result, HTTP status when available, and failure category; they never include form values, keys, or provider response text.

For delivery QA, use a separate form/key in ignored `.env.local` with the same filtering settings as production. Space out clearly labeled, distinct test messages rather than submitting repeated fixtures in a burst. Provider acceptance is not proof of inbox delivery: verify each request in the provider Inbox and Spam tabs and confirm email arrival. A blocked CORS response cannot reveal its HTTP status to JavaScript, so the page must preserve input and report unconfirmed delivery rather than guessing or retrying. Do not disable spam protection to make a test pass.

Contact and search regressions: `node --import tsx --test tests/contact.test.ts tests/search.test.ts`. Native Node deployment startup and streaming: `node --test tests/search-runtime.test.mjs` (compiles the API as Node ESM into a temporary directory, then runs plain Node without a TypeScript loader).

---

## 🌐 Deployment

You can deploy this site to any static host (Netlify, Vercel, GitHub Pages, etc.):

```bash
npm run build
# or
yarn build
```

The output will be in the `dist/` folder.

---

## 🤝 Contributing

Pull requests and suggestions are welcome!  
For major changes, please open an issue first.

---

## 📄 License

[MIT](LICENSE)

---

## 🙏 Support

If you like this project, consider [buying me a coffee](https://www.buymeacoffee.com/eyenike)!

---

**Built with [Astro](https://astro.build) and ❤️ by Teri Eyenike**

## Search discovery and syndication

The sitemap (`/sitemap.xml`), RSS feed (`/rss.xml`), and AI reading guide
(`/llms.txt`) are generated from the blog collection. Each article also exposes
an alternate `/articles/<slug>.md` representation. On Vercel, Markdown responses
are marked `noindex, follow` so the HTML article remains the search landing page.
The Markdown guide is an optional convenience for readers and agents; it does
not guarantee indexing, rankings, or AI citations.

### Complete ownership verification

1. Open [Google Search Console](https://search.google.com/search-console/) and add
   the Domain property `iamteri.tech`. Add the exact DNS TXT value Google provides
   at the authoritative DNS provider, then click Verify. Domain verification
   covers both `www` and the root domain.
2. Submit `https://www.iamteri.tech/sitemap.xml` in the Sitemaps report.
3. Inspect `https://www.iamteri.tech/building-ai-product-discovery-engine-searchapi-mcp/`.
   Run Test live URL, then Request indexing if eligible. Check the selected
   canonical and indexing status later; a successful live test is not proof of indexing.
4. Add the site in [Bing Webmaster Tools](https://www.bing.com/webmasters/),
   import the verified Search Console property when offered, and submit the same
   sitemap. Use URL Inspection to check the article.

### Make cross-posting support the original

For articles first published here, set every cross-post's canonical/original URL
to the exact `https://www.iamteri.tech/<slug>/` address when the platform supports
it. Add a visible "Originally published" link back to that article. When a
publisher owns the original, preserve that publisher's canonical URL instead.
A canonical hint and a backlink serve different purposes; neither guarantees
Google's canonical selection or an increase in Ahrefs Domain Rating.

Prioritize existing, relevant relationships: check author bios at publications
where Teri already writes, project README author links, speaker profiles, and
partner resource pages. Ask the SearchApi team to consider linking the tutorial
from a relevant example or community resource page. Review each existing profile
before making changes; do not mass-submit links or buy ranking links.

### Measure results

Record Search Console impressions, clicks, queries, indexed pages, and Google's
selected canonical for the new article. Track referring domains and relevant
editorial links in a backlink tool separately. Ahrefs DR measures backlink
profile strength; code changes alone cannot produce a promised score increase.
After each deployment verify that `/robots.txt`, `/sitemap.xml`, `/llms.txt`, the
article HTML, and its Markdown representation return successfully. Confirm that
Markdown responses include `X-Robots-Tag: noindex, follow` on the deployed host.

References: [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl),
[canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls),
[Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide),
[Ahrefs Domain Rating](https://help.ahrefs.com/en/articles/1409408-what-is-domain-rating-dr).

### Search ownership files and IndexNow

Keep `public/google9cb124532f1e1fdc.html` and `public/BingSiteAuth.xml` deployed:
Google Search Console and Bing Webmaster Tools use them to verify ownership of
`https://www.iamteri.tech/`. The Domain property still requires separate DNS
verification; the URL-prefix property covers this site's canonical HTTPS host.

After deploying new or changed content, run `npm run submit:indexnow` to notify
participating search engines of the live sitemap's canonical URLs. The command
checks the deployed verification file before submitting and reports receipt
separately from indexing. Keep `public/indexnow-key.txt` available at its current
URL. IndexNow does not submit articles to Google Search Console.

## Optional work search (Phase 3 review)

The site stays static. `api/ask.ts` is a standalone Vercel Node.js 24 function;
no Astro server adapter is needed. The header search button and Cmd/Ctrl+K open
an accessible native dialog. Source passages load only when it opens. Without
AI configuration, it offers source search with excerpts and links.

The default answer provider is Groq, using `openai/gpt-oss-120b` hosted by Groq
and authenticated with `GROQ_API_KEY`. The model's `openai/` namespace does not
make this an OpenAI API request. Use Groq's Free plan for this trial; provider
quotas still apply. No automatic fallback to a paid provider is configured.
Groq uses conservative local keyword retrieval over the bundled public corpus:
no OpenAI key, paid embeddings, or vector database is required. Paraphrase
matching is less flexible than semantic retrieval; uncertain queries return the
contact fallback rather than drawing on general model knowledge.

`npm run search:index` chunks published posts, published projects, talks, the
shared bio, and service descriptions into `src/search/generated/index.json`.
Draft projects and TODO metadata are excluded. `npm run build` refreshes those
chunks without making API requests. Only plain passages, never vectors or
secrets, appear in `/search-index.json`.

For local review, keep credentials in ignored `.env.local`:

```dotenv
GROQ_API_KEY=your-groq-key
AI_SEARCH_PROVIDER=groq
GROQ_MODEL=openai/gpt-oss-120b
```

```sh
npm run build
npm run preview:search -- --ai
# http://127.0.0.1:4323 — real Groq answers
# Omit --ai for source search only.
```

The review server binds only to loopback. Without Redis credentials it uses an
in-memory limiter/cache for local review. If Redis credentials are present,
it uses Redis instead. Deployment requires Redis. `astro dev` previews source
search; `preview:search` also runs the real API handler locally.

For Vercel, set Node.js to 24.x and configure `AI_SEARCH_PROVIDER=groq`,
`GROQ_API_KEY`, optional `GROQ_MODEL`, `UPSTASH_REDIS_REST_URL`,
`UPSTASH_REDIS_REST_TOKEN`, and a random `AI_SEARCH_RATE_LIMIT_SALT`.
Set `AI_SEARCH_ENABLED=true` to enable answers. Redis provides atomic limits of
eight requests per visitor per minute and 100 uncached requests per 24-hour
window, plus one-hour answer caching. Provider limits may be lower; upstream
429 responses produce a helpful limit message. Cache keys include provider,
corpus version, and model. A Redis outage fails closed. Visitor IPs are
HMAC-hashed; questions are not logged by the code. The selected answer provider
receives the question and matching public passages; Redis caches answers and
public sources under hashed question keys.

`AI_SEARCH_ENABLED=false` disables AI on the server at runtime. Rebuild after
changing this flag so the search UI also uses the correct mode: when built with
AI disabled, it serves cached source results without calling `/api/ask`.
`PUBLIC_WORK_SEARCH_ENABLED=false` hides the complete search interface on the
next build. All content, navigation, and contact options remain available.

The optional OpenAI path remains available only through an explicit
`AI_SEARCH_PROVIDER=openai` setting. It requires `OPENAI_API_KEY`, funded API
usage, and `npm run search:embed` to create/cache 512-dimensional
`text-embedding-3-small` vectors after content changes. Unchanged chunks reuse
vectors; missing/stale vectors disable OpenAI answers. Never run `search:embed`
for the Groq-only trial. `AI_SEARCH_MODEL` configures only the OpenAI model;
`GROQ_MODEL` configures only the Groq model.

The endpoint bounds input and output, checks the request origin, treats retrieved
text as untrusted data, gives the model no tools, and checks citation numbers.
Interrupted/uncited answers are cleared. Low-confidence retrieval returns
"I don't have that on this site" with a contact link. These safeguards reduce
unsupported answers; citations still need human review. Tests use synthetic
fixtures and mocked provider streams: `npm run test:search`.

Before deploying, verify streaming, unknown questions, citation accuracy,
cancellation, provider quotas, and distributed Redis limits on a Vercel preview.
No new biographical content or OpenAI credits are needed for the Groq trial.
