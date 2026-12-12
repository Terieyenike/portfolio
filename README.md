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
- **Contact page:** The email link opens a prefilled Gmail compose window. Visitors add their message and send it from Gmail; no form service or environment variables are required.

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
