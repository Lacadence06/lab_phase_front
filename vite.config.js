import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy conservé pour le mode "backend local".
    // Il n'est utilisé que si VITE_API_URL n'est pas défini (fallback "/api").
    // En l'état actuel, le frontend appelle directement Render via VITE_API_URL.
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
