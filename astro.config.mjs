// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import rehypeChatReplays from './src/lib/markdown/rehype-chat-replays';
import rehypeEmbeds from './src/lib/markdown/rehype-embeds';
import rehypeFigures from './src/lib/markdown/rehype-figures';
import rehypeImageSizes from './src/lib/markdown/rehype-image-sizes';
import rehypeExternalLinks from './src/lib/markdown/rehype-external-links';

// https://astro.build/config
export default defineConfig({
  // Old URLs that moved. Static builds get a tiny page that forwards to the new address.
  redirects: {
    '/about': '/profile',
    '/field-notes/sakura-sightings': '/field-notes/sakura/',
    '/field-notes/lost-chronicles-sakura': '/field-notes/sakura/',
    '/field-notes/lost-chronicles-edgewalk': '/field-notes/the-cn-tower-edgewalk/',
    '/field-notes/lost-chronicles-meeting-pink-five': '/field-notes/meeting-pink-five/',

  },
  site: 'https://the13thgeek.com',
  integrations: [
    // The design system preview lives outside src/pages so it never ships with the site.
    // `npm run dev` still serves it at /dev/design-system; `astro build` leaves it out.
    {
      name: 'dev-only-pages',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') injectRoute({ pattern: '/dev/design-system', entrypoint: './src/dev/design-system.astro' });
        },
        // Saving a chat replay (.json) refreshes the pages that show it
        'astro:server:setup': ({ server, refreshContent }) => {
          server.watcher.on('change', (file) => {
            if (file.replaceAll('\\', '/').includes('/src/data/chat-replays/')) refreshContent?.({});
          });
        },
      },
    },
    // Writes sitemap-index.xml (+ sitemap-0.xml) at build time from every page Astro builds,
    // so search engines find every post and project. Leave out pages nobody should land on.
    sitemap({
      filter: (page) =>
        !page.includes('/dev/') &&      // dev-only pages (never built, but kept here as a guard)
        !page.endsWith('/404/') &&
        !page.endsWith('/about/'),      // redirect page, not real content
    }),
  ],
  // Extra steps for every Markdown post, run in this order after Markdown becomes HTML (see each file):
  // lone replay: links -> Twitch-style chat boxes, lone video/social links -> click-to-load players and link cards, images -> figures and galleries,
  // then real width/height on every image. Fenced code (```js) is coloured by Shiki, built into Astro.
  markdown: {
    processor: satteri({ hastPlugins: [rehypeChatReplays, rehypeEmbeds, rehypeFigures, rehypeImageSizes, rehypeExternalLinks] }),
    shikiConfig: { theme: 'github-dark-default' },
  },
  base: '/',
  // Keep the built HTML formatted so View Source is readable (Astro squashes it onto a few
  // long lines by default). GitHub Pages gzips responses, so the extra whitespace costs little.
  compressHTML: true,
});