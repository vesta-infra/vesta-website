import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://getvesta.sh',
  markdown: {
    // Black, neutral-and-amber theme to match the True Black palette.
    shikiConfig: { theme: 'vesper' },
  },
  integrations: [
    tailwind(),
    mdx(),
    sitemap({
      // Only forwards to the quick start.
      filter: (page) => page !== 'https://getvesta.sh/docs/',
      // As in the canonical links.
      serialize: (item) => ({ ...item, url: item.url.replace(/([^/])\/$/, '$1') }),
    }),
  ],
});
