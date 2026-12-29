import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project page on GitHub Pages: https://greg711002.github.io/jack-portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/jack-portfolio/',
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
