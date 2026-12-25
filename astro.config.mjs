import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hotelmama.lv',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'lv', locales: { lv: 'lv', en: 'en', ru: 'ru' } },
    }),
  ],
});
