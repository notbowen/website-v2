// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import { satteri } from '@astrojs/markdown-satteri';
import { dropCapPlugin } from './src/lib/drop-cap-plugin.ts';
import { signOffPlugin } from './src/lib/sign-off-plugin.ts';

/**
 * Bownt, the site's own typeface. Only the styles the site uses are listed.
 * @param {string} file
 * @param {number} weight
 * @param {'normal' | 'italic'} [style]
 */
const bownt = (file, weight, style = 'normal') => ({
  /** @type {[string]} */
  src: [`./src/assets/fonts/${file}.woff2`],
  weight,
  style,
});

// https://astro.build/config
export default defineConfig({
  // Set this to the deployed URL once you have one (used for canonical links, sitemaps, RSS).
  // site: 'https://example.com',
  markdown: {
    processor: satteri({ hastPlugins: [dropCapPlugin, signOffPlugin] }),
    shikiConfig: {
      theme: 'github-light',
    },
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Bownt Serif',
      cssVariable: '--font-bownt-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          bownt('BowntSerif-Regular', 400),
          bownt('BowntSerif-Italic', 400, 'italic'),
          bownt('BowntSerif-SemiBold', 600),
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Bownt Sans',
      cssVariable: '--font-bownt-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: { variants: [bownt('BowntSans-Regular', 400), bownt('BowntSans-Medium', 500)] },
    },
    {
      provider: fontProviders.local(),
      name: 'Bownt Mono',
      cssVariable: '--font-bownt-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: { variants: [bownt('BowntMono-Regular', 400)] },
    },
  ],

  adapter: cloudflare({
    prerenderEnvironment: 'node',
    imageService: 'compile',
  }),
});
