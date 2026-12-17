import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import matter from "gray-matter";
import { loadEnv } from "vite";
import { bio } from "../src/data/bio";
import { talks, speaking } from "../src/data/talks";
import { services } from "../src/data/services";
import type { SearchChunk, SearchIndex } from "../src/search/types";

const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const chunks: SearchChunk[] = [];
const hash = (text: string) => createHash("sha256").update(text).digest("hex");
const clean = (text: string) =>
  text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#*_`>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function add(
  title: string,
  href: string,
  kind: SearchChunk["kind"],
  text: string,
) {
  const words = clean(text).split(/\s+/);
  for (let start = 0; start < words.length; start += 180) {
    const passage = words
      .slice(start, start + 220)
      .join(" ")
      .trim();
    if (!passage) continue;
    chunks.push({
      id: hash(`${href}:${passage}`).slice(0, 20),
      title,
      href,
      kind,
      text: passage,
    });
    if (start + 220 >= words.length) break;
  }
}

for (const folder of (
  await readdir("src/content/blog", { withFileTypes: true })
)
  .filter((entry) => entry.isDirectory())
  .sort((a, b) => a.name.localeCompare(b.name))) {
  const { data, content } = matter(
    await readFile(`src/content/blog/${folder.name}/index.md`, "utf8"),
  );
  if (data.draft) continue;
  add(
    String(data.title),
    `/${String(data.slug || folder.name)}/`,
    "writing",
    `${data.title}. ${data.description}. ${content}`,
  );
}
const projectFiles = await Promise.all(
  (await readdir("src/content/projects"))
    .filter((name) => name.endsWith(".json"))
    .map(async (filename) => ({
      filename,
      project: JSON.parse(
        await readFile(`src/content/projects/${filename}`, "utf8"),
      ),
    })),
);
for (const { filename, project } of projectFiles.sort(
  (a, b) =>
    a.project.order - b.project.order || a.filename.localeCompare(b.filename),
)) {
  if (project.status !== "published") continue;
  add(
    project.title,
    `/projects/#${filename.replace(/\.json$/, "")}`,
    "project",
    [
      project.title,
      project.description,
      project.outcome,
      project.tags.join(", "),
      project.year,
    ]
      .filter(Boolean)
      .map((value) => String(value).replace(/\.$/, ""))
      .join(". "),
  );
}
for (const talk of talks)
  add(
    talk.title,
    "/speaking/",
    "talk",
    `${talk.title}. ${talk.organization}. ${talk.date}. ${talk.description}`,
  );
add(
  "About Teri Eyenike",
  "/about/",
  "bio",
  `${bio.summary} ${bio.availability} Tools: ${bio.tools.join(", ")}.`,
);
add(
  "Speaking and booking",
  "/speaking/",
  "talk",
  `${speaking.intro} ${speaking.audienceIntro} ${speaking.formatsFallback} Book a talk or discuss your event through the contact page.`,
);
for (const service of services)
  add(
    service.title,
    `/work-with-me/#${service.id}`,
    "bio",
    `${service.offer} ${service.deliverables.join(". ")} ${service.process.join(". ")}`,
  );

const file = "src/search/generated/index.json";
let previous: SearchIndex | undefined;
try {
  previous = JSON.parse(await readFile(file, "utf8"));
} catch {
  /* First build. */
}
const model = env.AI_SEARCH_EMBEDDING_MODEL || "text-embedding-3-small";
const dimensions = 512;
const embed = process.argv.includes("--embed");
if (embed && !env.OPENAI_API_KEY)
  throw new Error("Set OPENAI_API_KEY locally before generating embeddings.");
const old = new Map(previous?.chunks.map((chunk) => [chunk.id, chunk]) || []);
const pending: SearchChunk[] = [];
for (const chunk of chunks) {
  const cached = old.get(chunk.id);
  if (
    previous?.embeddingModel === model &&
    previous?.dimensions === dimensions &&
    cached?.vector?.length === dimensions
  )
    chunk.vector = cached.vector;
  else pending.push(chunk);
}
if (embed) {
  for (let start = 0; start < pending.length; start += 32) {
    const batch = pending.slice(start, start + 32);
    const response = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        dimensions,
        input: batch.map((chunk) => `${chunk.title}\n${chunk.text}`),
        encoding_format: "float",
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok)
      throw new Error(
        `Embedding service failed (${response.status}); existing index was not overwritten.`,
      );
    const result = (await response.json()) as {
      data: { index: number; embedding: number[] }[];
    };
    if (
      result.data.length !== batch.length ||
      new Set(result.data.map((item) => item.index)).size !== batch.length
    )
      throw new Error("Incomplete embedding response.");
    for (const item of result.data) {
      if (
        !batch[item.index] ||
        item.embedding.length !== dimensions ||
        item.embedding.some((n) => !Number.isFinite(n))
      )
        throw new Error("Invalid embedding response.");
      batch[item.index].vector = item.embedding;
    }
  }
}
const complete = chunks.every((chunk) => chunk.vector?.length === dimensions);
const index: SearchIndex = {
  version: hash(
    `${model}:${dimensions}:` +
      JSON.stringify(chunks.map(({ vector: _vector, ...chunk }) => chunk)),
  ).slice(0, 20),
  embeddingModel: complete ? model : null,
  dimensions: complete ? dimensions : null,
  chunks,
};
await mkdir("src/search/generated", { recursive: true });
await writeFile(file, JSON.stringify(index));
console.log(
  `Indexed ${chunks.length} public passages; ${complete ? "semantic retrieval ready" : "source-search preview (run npm run search:embed for semantic retrieval)"}.`,
);
