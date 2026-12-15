import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";
import { autoNewTabExternalLinks } from './src/autoNewTabExternalLinks';

import partytown from "@astrojs/partytown";

const { GTAG_MEASUREMENT_ID } = loadEnv(process.env.NODE_ENV || "production", process.cwd(), "");

// https://astro.build/config
export default defineConfig({
  site: 'https://www.iamteri.tech',
  integrations: [mdx(), tailwind(), ...(GTAG_MEASUREMENT_ID ? [partytown()] : [])],
  vite: {
    plugins: [{
      name: 'ignore-devtools-version-probe',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          // Debugging tools probe this URL; keep it out of Astro's article router.
          const pathname = req.url?.split('?')[0];
          if ((req.method === 'GET' || req.method === 'HEAD') &&
              (pathname === '/json/version' || pathname === '/json/version/')) {
            res.writeHead(204, { 'Cache-Control': 'no-store' });
            res.end();
            return;
          }
          next();
        });
      },
    }],
  },
  markdown: {
    extendDefaultPlugins: true,
    rehypePlugins: [[autoNewTabExternalLinks, {
      domain: 'localhost:4321'
    }]]
  }
});
