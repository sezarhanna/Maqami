import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// In development the browser talks to Vite on :5173. Requests to /api are
// forwarded (proxied) to the FastAPI server on :8000, so the browser sees one
// origin and we avoid CORS trouble while coding. In production a reverse proxy
// (nginx) or the load balancer does the same job.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': process.env.VITE_API_PROXY ?? 'http://localhost:8000',
    },
  },
})
