export interface SearchChunk {
  id: string;
  title: string;
  href: string;
  kind: "writing" | "project" | "talk" | "bio";
  text: string;
  vector?: number[];
}
export interface SearchIndex {
  version: string;
  embeddingModel: string | null;
  dimensions: number | null;
  chunks: SearchChunk[];
}
export interface Source {
  id: number;
  title: string;
  href: string;
  excerpt: string;
}
