// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const siteUrl = 'https://AndressaLF.github.io';
const base = '/siftedblue-site';

export default defineConfig({
  site: siteUrl,
  base,
  output: 'static',
  integrations: [tailwind()],
  redirects: {
    '/reviews': '/the-verdict',
  },
});
