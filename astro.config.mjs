import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://martin.kramolis.cz',
  output: 'static',
  integrations: [
    // /matfyz/ is not linked from anywhere and has noindex, so it stays out of the sitemap too
    sitemap({ filter: (page) => !page.endsWith('/matfyz/') }),
  ],
});
