// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://seraveem.github.io',
  base: '/Karya-Agri-Nusantara',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
