import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://lufox-digital.github.io',
  trailingSlash: 'always',
  redirects: {
    // The plan's URL shape uses /en/. English is served from the bare root so
    // the organisation's strongest URL stays canonical, so /en/ forwards there
    // rather than becoming a second, competing English page.
    '/en/': '/',
    // GitHub Pages does not redirect the site of a renamed repository.
    '/typo3_http_guard/': 'https://lufox-digital.github.io/t3x-lf-http-guard/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
