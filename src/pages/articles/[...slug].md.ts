import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";

const assets = import.meta.glob<string>(
  "/src/content/blog/**/*.{png,jpg,jpeg,gif,webp,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection("blog");
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
};

export const GET: APIRoute = ({ props, site }) => {
  const post = props.post as CollectionEntry<"blog">;
  const canonical =
    post.data.canonicalUrl || new URL(`/${post.slug}/`, site!).href;
  // Keep the HTML article canonical and resolve relative Markdown assets.
  const body = post.body.replace(
    /(!?\[[^\]]*\]\()\.\/([^\s)]+)(\))/g,
    (_match, prefix, asset, suffix) =>
      `${prefix}${new URL(assets[`/src/content/blog/${post.id.slice(0, post.id.lastIndexOf("/"))}/${asset}`] || asset, canonical).href}${suffix}`,
  );
  const markdown = `# ${post.data.title}\n\n${post.data.description}\n\nAuthor: Teri Eyenike\nPublished: ${post.data.pubDate.toISOString().slice(0, 10)}\n${post.data.updatedDate ? `Updated: ${post.data.updatedDate.toISOString().slice(0, 10)}\n` : ""}Canonical: ${canonical}\n\n${body}`;
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${canonical}>; rel="canonical"`,
      "X-Robots-Tag": "noindex, follow",
    },
  });
};
