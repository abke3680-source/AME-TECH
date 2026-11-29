import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' + HashRouter → le site fonctionne sur GitHub Pages (project site
// ou user/organization site) sans configuration supplémentaire.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: '0.0.0.0', allowedHosts: true },
  preview: { host: '0.0.0.0', allowedHosts: true },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
})
