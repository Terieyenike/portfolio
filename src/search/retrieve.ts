import type { SearchChunk, Source } from "./types.js";

const stop = new Set(
  "a an the of in on at to for and or with is are was were be been this that it i me my you your he his teri eyenike what which who how can could do does did about some please tell has have had from site work would like there".split(
    " ",
  ),
);
export function tokens(value: string): string[] {
  return [
    ...new Set(
      value
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .match(/[a-z0-9+#]+/g) || [],
    ),
  ]
    .map(
      (word) =>
        ({
          built: "build",
          building: "build",
          builds: "build",
          projects: "project",
          articles: "writing",
          article: "writing",
          written: "writing",
          write: "writing",
          talks: "talk",
          speaking: "talk",
          booking: "book",
        })[word] || word,
    )
    .filter((word) => word.length > 1 && !stop.has(word));
}

export function cosine(a: number[], b: number[]) {
  if (a.length !== b.length) return 0;
  let dot = 0,
    normA = 0,
    normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] ** 2;
    normB += b[i] ** 2;
  }
  return normA && normB ? dot / Math.sqrt(normA * normB) : 0;
}

export function retrieve(
  query: string,
  chunks: SearchChunk[],
  vector?: number[],
) {
  let terms = tokens(query);
  const projectsOnly =
    terms.includes("project") &&
    terms.every((term) =>
      ["project", "build", "recent", "latest", "show", "list"].includes(term),
    );
  if (projectsOnly) terms = ["project"];
  if (!terms.length) return [];
  const ranked = chunks
    .filter((chunk) => !projectsOnly || chunk.kind === "project")
    .map((chunk) => {
      const title = tokens(`${chunk.title} ${chunk.kind}`);
      const body = tokens(chunk.text);
      const matched = terms.filter(
        (term) => title.includes(term) || body.includes(term),
      );
      const coverage = matched.length / terms.length;
      const titleScore =
        terms.filter((term) => title.includes(term)).length / terms.length;
      const semantic =
        vector && chunk.vector ? cosine(vector, chunk.vector) : 0;
      const score = coverage * 0.65 + titleScore * 0.35 + semantic * 0.35;
      return { chunk, coverage, semantic, score };
    })
    .filter((hit) => hit.coverage >= 0.6 && (!vector || hit.semantic >= 0.25))
    .sort((a, b) => b.score - a.score);
  if (!ranked[0] || ranked[0].score < 0.35) return [];
  // Include a few passages per source without letting a long post crowd everything else out.
  const counts = new Map<string, number>();
  return ranked
    .filter(({ chunk }) => {
      const count = counts.get(chunk.href) || 0;
      counts.set(chunk.href, count + 1);
      return count < 2;
    })
    .slice(0, 5)
    .map(({ chunk }) => chunk);
}

export function sourcesFor(chunks: SearchChunk[]): Source[] {
  // Multiple retrieved passages can belong to one page. Give that page a single
  // citation number while retaining all of its relevant passages for grounding.
  const pages = new Map<string, { source: Source; passages: Set<string> }>();
  for (const chunk of chunks) {
    let page = pages.get(chunk.href);
    if (!page) {
      page = {
        source: {
          id: pages.size + 1,
          title: chunk.title,
          href: chunk.href,
          excerpt: "",
        },
        passages: new Set(),
      };
      pages.set(chunk.href, page);
    }
    page.passages.add(chunk.text);
  }
  return [...pages.values()].map(({ source, passages }) => ({
    ...source,
    excerpt: [...passages].join("\n\n"),
  }));
}
