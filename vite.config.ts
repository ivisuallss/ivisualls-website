import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/ivisualls-website/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'github-pages-spa-fallback',
      closeBundle() {
        const distDir = resolve(process.cwd(), 'dist')
        copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'))
      },
    },
  ],
})