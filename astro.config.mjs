// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output → served by Cloudflare Workers (Static Assets). See docs/DEPLOY.md
export default defineConfig({
  site: 'https://sailing-circus.at',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // internal / personalised pages never go into the sitemap
      filter: (page) => !/\/(design|thank-you)\//.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de-AT' } },
    }),
  ],
  image: {
    layout: 'constrained',
    responsiveStyles: false,
  },
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
