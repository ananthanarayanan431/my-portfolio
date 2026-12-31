// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ananthanarayanan.com',
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Only imported on demand, so Vite would miss it at startup and the dev server could
    // answer 504 for it after `astro check` or a build rewrites the shared cache.
    optimizeDeps: { include: ['matter-js'] },
  },
});
