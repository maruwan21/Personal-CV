import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import vault from './vault/plugin.js'

export default defineConfig(({ mode }) => {
  // Variabel CV_ hanya dibaca saat build, tidak ikut dikirim ke browser.
  const env = loadEnv(mode, import.meta.dirname, 'CV_')
  return { base: './', plugins: [react(), vault(env)] }
})
