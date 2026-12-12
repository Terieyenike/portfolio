import { readFile } from "node:fs/promises";

const origin = "https://www.iamteri.tech";
const key = (await readFile(new URL("../public/indexnow-key.txt", import.meta.url), "utf8")).trim();
const keyLocation = `${origin}/indexnow-key.txt`;
const liveKey = await fetch(keyLocation);
if (!liveKey.ok || (await liveKey.text()).trim() !== key) {
  throw new Error("Deploy the current IndexNow verification file before submitting.");
}
const sitemap = await fetch(`${origin}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap request failed: ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1].replaceAll("&amp;", "&"));
if (!urlList.length || urlList.some((url) => new URL(url).origin !== origin)) {
  throw new Error("Sitemap must contain canonical URLs from this website.");
}
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
});
if (![200, 202].includes(response.status)) {
  throw new Error(`IndexNow submission failed: ${response.status} ${await response.text()}`);
}
console.log(`IndexNow received ${urlList.length} canonical URLs (HTTP ${response.status}). This confirms receipt, not indexing.${response.status === 202 ? " Key validation is pending." : ""}`);
