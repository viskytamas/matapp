import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // App is served from https://tzkvar.site/matapp/
  base: '/matapp/',
  plugins: [react(), tailwindcss()],
})
