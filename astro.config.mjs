import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const root = dirname(fileURLToPath(import.meta.url));
const blogDir = join(root, 'src/content/blog');
const hasPosts = existsSync(blogDir) && readdirSync(blogDir).some((name) => name.endsWith('.md'));

/** Redirect shells and noindex pages stay out of the sitemap. /blog/ is a redirect while the collection is empty. */
const REDIRECT_PATHS = new Set([
  '/privacy-policy/',
  '/privacy/',
  '/howwedoit/',
  '/services/product-software/',
  '/services/hardware-pcb/',
  '/services/mechanical/',
  '/services/software/',
  '/services/dfm/',
  '/markets/us/',
  '/markets/serbia/',
  '/plug-in/',
  '/plug-in-/',
  '/blog/pcb-library-management/',
  '/blog/is32fl3202_review/',
  '/blog/tcke9_review/',
  '/blog/post-opening/',
  '/blog/IS32FL3202_review/',
  '/blog/TCKE9_review/',
  '/blog/IS32Fl3202_review/',
  ...(hasPosts ? [] : ['/blog/']),
]);

export default defineConfig({
  site: 'https://embedded-consultants.com',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== '/sitemap.xml' && !REDIRECT_PATHS.has(path);
      },
      lastmod: new Date(),
    }),
  ],
});
