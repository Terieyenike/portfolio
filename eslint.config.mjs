import js from "@eslint/js";
import ts from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
  { ignores: ["node_modules/**", "dist/**", ".astro/**", ".vercel/**", "public/**", "yarn.lock"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...astro.configs.recommended,
  {
    languageOptions: { globals: {
      window: "readonly", document: "readonly", navigator: "readonly", console: "readonly", process: "readonly",
      Buffer: "readonly", URL: "readonly", URLSearchParams: "readonly", Response: "readonly", Request: "readonly",
      btoa: "readonly", fetch: "readonly", crypto: "readonly", TextEncoder: "readonly", TextDecoder: "readonly", AbortSignal: "readonly",
      HTMLElement: "readonly", HTMLInputElement: "readonly", HTMLSelectElement: "readonly", HTMLTextAreaElement: "readonly",
      HTMLFormElement: "readonly", HTMLAnchorElement: "readonly", HTMLFieldSetElement: "readonly", HTMLButtonElement: "readonly",
      HTMLIFrameElement: "readonly", Element: "readonly", Node: "readonly", FormData: "readonly", IntersectionObserver: "readonly",
      requestAnimationFrame: "readonly", setTimeout: "readonly", clearTimeout: "readonly", localStorage: "readonly",
    } },
    rules: {
      // Older templates use untyped Astro props. Keep lint useful without a wholesale rewrite.
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }],
    },
  },
  { files: ["src/env.d.ts"], rules: { "@typescript-eslint/triple-slash-reference": "off" } },
  { files: ["**/*.astro"], languageOptions: { parserOptions: { parser: ts.parser } } },
];
