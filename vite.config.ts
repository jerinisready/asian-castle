import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pageFiles } from './vite-plugin-pages.ts'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs: the build works from any path, e.g. GitHub Pages at
  // https://<user>.github.io/asian-castle/ or the custom domain root. Pages live in folders
  // (menu/index.html), so pageFiles() adds a '../' to their asset links.
  base: './',
  plugins: [react(), pageFiles()],
})
