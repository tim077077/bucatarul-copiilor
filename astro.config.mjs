import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.bucatarulcopiilor.ro',
  trailingSlash: 'never',
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
  // Old pages merged in the Dec 2026 restructure (the live server does the same with 301s in .htaccess)
  redirects: { '/landing': '/', '/meniu': '/catering-gradinite#meniu', '/evenimente': '/evenimente-sportive', '/comenzi-craciun': '/comenzi' },
  build: { format: 'file' },
});
