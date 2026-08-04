import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Figma token 放在项目根的 .figma-key（已 gitignore），没有该文件时链接取图功能不可用，粘贴/拖图不受影响
const keyFile = path.resolve(__dirname, '.figma-key')
const figmaToken = fs.existsSync(keyFile) ? fs.readFileSync(keyFile, 'utf8').trim() : ''

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/figma-api': {
        target: 'https://api.figma.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/figma-api/, ''),
        headers: figmaToken ? { 'X-Figma-Token': figmaToken } : {},
      },
    },
  },
})
