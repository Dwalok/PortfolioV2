import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://samuelvanderhoeven.fr',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
