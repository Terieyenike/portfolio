import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { identity } from "../../data/site";

const require = createRequire(import.meta.url);
const font = readFileSync(require.resolve("@fontsource/inter/files/inter-latin-600-normal.woff"));

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection("blog")).map((post) => ({ params: { slug: post.slug }, props: { post } }));

// Render once at build time: no image service, remote fonts, or browser JS.
export const GET: APIRoute = async ({ props }) => {
  const post = props.post as CollectionEntry<"blog">;
  const svg = await satori({
    type: "div",
    props: {
      style: { display: "flex", flexDirection: "column", justifyContent: "space-between", width: 1200, height: 630, boxSizing: "border-box", backgroundColor: "#f4f2e9", color: "#171b16", padding: "56px 64px", borderTop: "14px solid #d8f16a", fontFamily: "Inter", fontWeight: 600 },
      children: [
        { type: "div", props: { style: { display: "flex", flexShrink: 0, justifyContent: "space-between", color: "#506814", fontSize: 24 }, children: [
          { type: "span", props: { children: "FIELD NOTES / TECHNICAL WRITING" } },
          { type: "span", props: { children: String(post.data.pubDate.getUTCFullYear()) } },
        ] } },
        { type: "div", props: { style: { display: "block", width: 1072, fontSize: post.data.title.length > 90 ? 54 : 64, lineHeight: 1.1, letterSpacing: "-2px" }, children: post.data.title } },
        { type: "div", props: { style: { display: "flex", flexShrink: 0, justifyContent: "space-between", fontSize: 25, borderTop: "1px solid #89916f", paddingTop: 24 }, children: [
          { type: "span", props: { children: identity.name } },
          { type: "span", props: { children: "iamteri.tech" } },
        ] } },
      ],
    },
  }, { width: 1200, height: 630, fonts: [{ name: "Inter", data: font, weight: 600, style: "normal" }] });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
