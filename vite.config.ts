import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  base: '/',
  build: {
    // read, and then removed, by scripts/prerender.mjs
    manifest: true,
    rollupOptions: { input: { main: 'index.html', static: 'src/static.ts' } },
  },
})
