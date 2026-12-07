import { defineConfig } from 'astro/config';

// BASE_PATH=/yola-restaurant/ para GitHub Pages; '/' en local.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  base: process.env.BASE_PATH || '/',
});
