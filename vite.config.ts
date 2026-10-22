import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change base to your repo name if deploying to GitHub Pages sub-path,
// e.g. base: '/jack-3d-portfolio/'
export default defineConfig({
  plugins: [react()],
  base: '/',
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
