import index from "../src/search/generated/index.json" with { type: "json" };
import { createHandler } from "../src/search/handler.js";
import { localStore, redisStore } from "../src/search/storage.js";
import type { SearchIndex } from "../src/search/types.js";

const local = localStore();
const handler = createHandler(index as SearchIndex, () => {
  const env = process.env;
  const provider = env.AI_SEARCH_PROVIDER || "groq";
  if (provider !== "groq" && provider !== "openai")
    throw new Error("Unsupported search provider.");
  const deployed = env.VERCEL === "1" || env.NODE_ENV === "production";
  const shared = env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN;
  return {
    provider,
    enabled: env.AI_SEARCH_ENABLED === "true",
    key: provider === "groq" ? env.GROQ_API_KEY : env.OPENAI_API_KEY,
    model:
      provider === "groq"
        ? env.GROQ_MODEL || "openai/gpt-oss-120b"
        : env.AI_SEARCH_MODEL || "gpt-6.1-terra",
    deployed,
    salt:
      env.AI_SEARCH_RATE_LIMIT_SALT ||
      (!deployed ? "local-review-only" : undefined),
    store: shared
      ? redisStore(env.UPSTASH_REDIS_REST_URL!, env.UPSTASH_REDIS_REST_TOKEN!)
      : !deployed && env.AI_SEARCH_ALLOW_LOCAL === "true"
        ? local
        : undefined,
  };
});
export default {
  fetch(request: Request) {
    // Vercel overwrites this header. Local review uses one shared visitor bucket.
    const ip =
      process.env.VERCEL === "1"
        ? request.headers
            .get("x-vercel-forwarded-for")
            ?.split(",")[0]
            ?.trim() || "unknown"
        : "local";
    return handler(request, ip);
  },
};
