import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pgii33.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});