import { defineConfig } from 'vite'

export default defineConfig({
  // Single page app shell. The dev server falls back to index.html for
  // /projects and /projects/:slug so the client router can take over.
  appType: 'spa',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          gsap: ['gsap', 'gsap/ScrollTrigger', 'lenis', 'split-type']
        }
      }
    }
  },
  server: {
    port: 5173,
    host: true
  },
  preview: {
    port: 4173,
    host: true
  }
})
