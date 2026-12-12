import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const articles = posts
    .map((post) => {
      const canonical =
        post.data.canonicalUrl || new URL(`/${post.slug}/`, site!).href;
      const markdown = new URL(`/articles/${post.slug}.md`, site!).href;
      return `- [${post.data.title}](${canonical}): ${post.data.description}${new URL(canonical).origin === site!.origin ? ` [Markdown](${markdown})` : " (External canonical source.)"}`;
    })
    .join("\n");
  const introduction =
    "# Teri Eyenike\n\n> Personal portfolio of Teri Eyenike, a software engineer in Nigeria. The site shares selected software projects, technical writing, résumé, and contact information.\n\nTeri builds web pages, applications, and developer tools. Teri is open to software engineering roles and collaboration in technical writing, consulting, and building company web pages.\n\n## About\n\n- [Homepage](https://www.iamteri.tech/): Overview of Teri's work and current opportunities.\n- [About](https://www.iamteri.tech/about/): Background, focus areas, and tools.\n- [Résumé](https://www.iamteri.tech/resume/): Experience, education, and selected work.\n- [Media kit](https://www.iamteri.tech/media-kit/): Bio, technology videos, and downloadable photos for press, speaking, and brand coverage.\n- [Contact](https://www.iamteri.tech/contact/): Contact options for roles and collaboration.\n\n## Selected work\n\n- [Projects](https://www.iamteri.tech/projects/): Portfolio projects and links to their demos or source code.\n- [Waitlist App](https://waitlist-app-vert.vercel.app/): Xata hackathon-winning Next.js waitlist project. [Source code](https://github.com/Terieyenike/xata-with-nextjs).\n- [Track Trips](https://tracktrips-app.vercel.app/): Travel journal and trip planner. [Source code](https://github.com/Terieyenike/track-trips).\n- [Smart Shopping List](https://github.com/the-collab-lab/tcl-49-smart-shopping-list): Team-built shopping list application.\n- [Caption Image](https://caption-image-gamma.vercel.app/): AI-assisted image captioning application. [Client source](https://github.com/Terieyenike/caption-image-client) and [server source](https://github.com/Terieyenike/caption-image-server).\n- [File Organizer](https://pypi.org/project/py-file-organizer/): Python command-line tool published on PyPI. [Source code](https://github.com/Terieyenike/py-file-organizer).\n\n";
  const footer =
    "## Contact\n\n- Email: [developedbyteri@gmail.com](mailto:developedbyteri@gmail.com)\n- [LinkedIn](https://www.linkedin.com/in/terieyenike)\n- [GitHub](https://github.com/Terieyenike)\n\n## Site information\n\n- [Sitemap](https://www.iamteri.tech/sitemap.xml)\n- [RSS feed](https://www.iamteri.tech/rss.xml)\n";
  return new Response(
    introduction + "## Technical articles\n\n" + articles + "\n\n" + footer,
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    },
  );
};
