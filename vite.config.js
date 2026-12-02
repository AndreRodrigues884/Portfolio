import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { agentReady } from './build/agent-ready.js'

export default defineConfig({
  base: '/Portfolio/',
  plugins: [vue(), tailwindcss(), agentReady()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
