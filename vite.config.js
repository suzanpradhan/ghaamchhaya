import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [tailwindcss(), svelte()],
  // The SSR bundle is only used by scripts/prerender.js; it needs no static assets.
  build: { copyPublicDir: !isSsrBuild },
}));
