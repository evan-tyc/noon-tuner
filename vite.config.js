import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // 使用相對路徑可同時相容本機預覽與任意 GitHub Pages 子路徑；建立倉庫後也可視需求改為 '/<repo-name>/'
  base: './',
})
