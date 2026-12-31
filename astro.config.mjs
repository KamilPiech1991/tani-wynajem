import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tani-wynajem.com.pl',
  trailingSlash: 'always',
  output: 'static',
  outDir: './dist'
});
