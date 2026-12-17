import index from "../search/generated/index.json";
import type { SearchIndex } from "../search/types";
// Embeddings remain server-side. Download source passages only when search opens.
export function GET() {
  return Response.json(
    {
      chunks: (index as SearchIndex).chunks.map(
        ({ vector: _vector, ...chunk }) => chunk,
      ),
    },
    {
      headers: {
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=300",
      },
    },
  );
}
