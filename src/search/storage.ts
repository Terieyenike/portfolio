import { createHash, createHmac } from "node:crypto";

export interface SearchStore {
  allow(key: string, limit: number, seconds: number): Promise<boolean>;
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}
export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export const visitorKey = (ip: string, salt: string) =>
  createHmac("sha256", salt).update(ip).digest("hex");

export function redisStore(
  url: string,
  token: string,
  request = fetch,
): SearchStore {
  if (new URL(url).protocol !== "https:")
    throw new Error("Redis requires HTTPS.");
  async function command(args: (string | number)[]) {
    const response = await request(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error("Search storage unavailable.");
    const payload = (await response.json()) as {
      result?: unknown;
      error?: string;
    };
    if (payload.error) throw new Error("Search storage unavailable.");
    return payload.result;
  }
  return {
    async allow(key, limit, seconds) {
      const count = await command([
        "EVAL",
        "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n",
        1,
        `work-search:${key}`,
        seconds,
      ]);
      if (typeof count !== "number")
        throw new Error("Invalid rate limit response.");
      return count <= limit;
    },
    async get(key) {
      const value = await command(["GET", `work-search:cache:${key}`]);
      return typeof value === "string" ? value : null;
    },
    async put(key, value) {
      await command(["SET", `work-search:cache:${key}`, value, "EX", 3600]);
    },
  };
}

// Local review only. Never selected in a deployed Vercel function.
export function localStore(): SearchStore {
  const entries = new Map<string, { value: string; expires: number }>();
  const read = (key: string) => {
    const entry = entries.get(key);
    if (entry && entry.expires > Date.now()) return entry;
    entries.delete(key);
  };
  const write = (key: string, value: string, seconds: number) => {
    if (entries.size > 1000) entries.clear();
    entries.set(key, { value, expires: Date.now() + seconds * 1000 });
  };
  return {
    async allow(key, limit, seconds) {
      const current = read(key);
      const count = Number(current?.value || 0) + 1;
      entries.set(key, {
        value: String(count),
        expires: current?.expires || Date.now() + seconds * 1000,
      });
      return count <= limit;
    },
    async get(key) {
      return read(`cache:${key}`)?.value || null;
    },
    async put(key, value) {
      write(`cache:${key}`, value, 3600);
    },
  };
}
