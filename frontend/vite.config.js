import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // En desarrollo /api va al backend local (backend/: npm run dev).
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  build: {
    // three.js (escena del hero) pesa ~900 kB pero se carga aparte con React.lazy.
    chunkSizeWarningLimit: 1000,
  },
})
