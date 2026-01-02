import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@scope/core': resolve(__dirname, '../packages/core/src'),
      '@scope/frame': resolve(__dirname, '../packages/frame/src'),
      '@scope/content-template': resolve(__dirname, '../packages/content-template/src'),
    }
  },
  server: {
    port: 3000,
  }
})
