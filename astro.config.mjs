import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zarzzzy.github.io',
  base: '/portafolio-main',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [{
    name: 'local-root',
    hooks: {
      'astro:config:setup': ({ command, updateConfig }) => {
        if (command === 'dev') updateConfig({ base: '/' });
      },
    },
  }],
});
