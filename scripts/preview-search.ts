// Local review server for the static site plus the same Web-standard Vercel handler.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { loadEnv } from "vite";
const env = loadEnv("production", process.cwd(), "");
for (const key of [
  "AI_SEARCH_PROVIDER",
  "GROQ_API_KEY",
  "GROQ_MODEL",
  "OPENAI_API_KEY",
  "AI_SEARCH_MODEL",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "AI_SEARCH_RATE_LIMIT_SALT",
])
  if (!process.env[key] && env[key]) process.env[key] = env[key];
process.env.AI_SEARCH_ENABLED = process.argv.includes("--ai")
  ? "true"
  : "false";
process.env.AI_SEARCH_ALLOW_LOCAL = "true";
const { default: api } = await import("../api/ask");
const root = resolve(process.env.SEARCH_PREVIEW_DIR || "dist");
const port = Number(process.env.SEARCH_PREVIEW_PORT || 4323);
const mime: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
    if (url.pathname === "/api/ask") {
      const body: Buffer[] = [];
      let size = 0;
      for await (const part of req) {
        size += part.length;
        if (size > 4096) {
          res.writeHead(413);
          res.end();
          return;
        }
        body.push(part);
      }
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers))
        if (value)
          headers.set(key, Array.isArray(value) ? value.join(", ") : value);
      const controller = new AbortController();
      res.on("close", () => controller.abort());
      const response = await api.fetch(
        new Request(url, {
          method: req.method,
          headers,
          ...(req.method !== "GET" && req.method !== "HEAD"
            ? { body: Buffer.concat(body) }
            : {}),
          signal: controller.signal,
        }),
      );
      res.writeHead(response.status, Object.fromEntries(response.headers));
      if (response.body)
        for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>)
          res.write(chunk);
      res.end();
      return;
    }
    let file = resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (!file.startsWith(`${root}/`) && file !== root) {
      res.writeHead(403);
      res.end();
      return;
    }
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    } catch {
      /* Read handles missing files. */
    }
    let data: Buffer;
    try {
      data = await readFile(file);
    } catch {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(await readFile(resolve(root, "404.html")));
      return;
    }
    res.writeHead(200, {
      "Content-Type": mime[extname(file)] || "application/octet-stream",
    });
    res.end(data);
  } catch {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
}).listen(port, "127.0.0.1", () =>
  console.log(
    `Portfolio review: http://127.0.0.1:${port} (${process.env.AI_SEARCH_ENABLED === "true" ? "live AI, local rate limits" : "source search only"})`,
  ),
);
