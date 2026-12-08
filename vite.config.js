import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // В dev-режиме (/api/*) проксируем на Node-сервер из docker (localhost:3000)
      '/api': 'http://localhost:3000',
      // Админка в dev-режиме: extensionless-файл public/admin отдаём как HTML
      '/admin': {
        target: 'http://localhost:5173',
        bypass(req, res) {
          const adminPath = fileURLToPath(new URL('../public/admin', import.meta.url))
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(readFileSync(adminPath))
        },
      },
    },
  },
})
