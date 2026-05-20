import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://palmcedarventures.com',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/api/'),
      serialize(item) {
        item.changefreq = 'weekly';
        if (item.url === 'https://palmcedarventures.com/') {
          item.priority = 1.0;
        } else if (item.url.includes('/service-areas/')) {
          item.priority = 0.8;
        } else if (item.url.includes('/services/')) {
          item.priority = 0.9;
        } else if (item.url.includes('/blog/')) {
          item.priority = 0.7;
        } else {
          item.priority = 0.8;
        }
        return item;
      },
    }),
  ],
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
