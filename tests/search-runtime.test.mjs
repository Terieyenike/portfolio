import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("the deployed search module starts under native Node ESM and handles requests", () => {
  const output = mkdtempSync(join(tmpdir(), "portfolio-search-runtime-"));
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc", "--module", "NodeNext",
    "--moduleResolution", "NodeNext", "--target", "ES2022", "--strict",
    "--skipLibCheck", "--resolveJsonModule", "--outDir", output, "api/ask.ts",
  ]);
  writeFileSync(join(output, "package.json"), JSON.stringify({ type: "module" }));
  const script = `
    import assert from "node:assert/strict";
    import index from "./src/search/generated/index.json" with { type: "json" };
    delete process.env.VERCEL;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    process.env.NODE_ENV = "test";
    process.env.AI_SEARCH_PROVIDER = "groq";
    process.env.AI_SEARCH_ENABLED = "false";
    process.env.AI_SEARCH_ALLOW_LOCAL = "true";
    process.env.AI_SEARCH_RATE_LIMIT_SALT = "test-only";
    process.env.GROQ_API_KEY = "test-only";
    let calls = 0;
    globalThis.fetch = async (url) => {
      calls++;
      assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
      return new Response('data: {"choices":[{"delta":{"content":"Runtime check [1]"},"finish_reason":null}]}\\n\\ndata: {"choices":[{"delta":{},"finish_reason":"stop"}]}\\n\\ndata: [DONE]\\n\\n');
    };
    const { default: api } = await import("./api/ask.js");
    assert.equal((await api.fetch(new Request("https://example.test/api/ask"))).status, 405);
    const request = () => new Request("https://example.test/api/ask", {
      method: "POST", headers: { origin: "https://example.test", "content-type": "application/json" },
      body: JSON.stringify({ question: index.chunks[0].title }),
    });
    assert.equal((await api.fetch(request())).status, 503);
    process.env.AI_SEARCH_ENABLED = "true";
    const response = await api.fetch(request());
    assert.equal(response.status, 200);
    const body = await response.text();
    assert.ok(body.includes("event: done"));
    assert.ok(!body.includes("event: error"));
    assert.equal(calls, 1);
    console.log("Native ESM startup and streaming passed");
  `;
  writeFileSync(join(output, "smoke.mjs"), script);
  const result = execFileSync(process.execPath, [join(output, "smoke.mjs")], { encoding: "utf8" });
  assert.match(result, /Native ESM startup and streaming passed/);
});
