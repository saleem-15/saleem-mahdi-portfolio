// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://saleem-mahdi-portfolio.pages.dev',
  output: 'static',
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
