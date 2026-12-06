import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dornmax.de',
  output: 'static',
  integrations: [mdx(), sitemap({ filter: url => !url.endsWith('/404/') })],
});
