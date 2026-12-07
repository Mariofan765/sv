import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // В dev-режиме (/api/*) проксируем на Node-сервер из docker (localhost:3000)
      '/api': 'http://localhost:3000',
    },
  },
})
