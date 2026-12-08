import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://colorblindtest.one',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
