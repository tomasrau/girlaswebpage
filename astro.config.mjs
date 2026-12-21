// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://girlas.com.ar',
  base: '/',
  output: 'static',
  integrations: [sitemap()],
  build: {
    assets: '_assets',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
