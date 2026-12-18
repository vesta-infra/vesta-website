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
    sitemap(),
  ],
});
