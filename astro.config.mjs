// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkForms from './src/lib/remark-forms.js';
import { redirects } from './src/data/redirects.js';

export default defineConfig({
  site: 'https://www.naisrael.org.il',
  // Every page is built as a folder with index.html, so the old WordPress
  // addresses (/meetings/, /about-na/faq/ …) keep working unchanged.
  build: { format: 'directory' },
  // Old addresses that WordPress used to forward automatically.
  redirects,
  markdown: {
    // Turns ```form blocks inside page files into real HTML forms.
    remarkPlugins: [remarkForms],
  },
  integrations: [sitemap()],
});
