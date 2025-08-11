import { defineConfig } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    host: true, // 모든 인터페이스에서 접근 가능
    strictPort: true,
    watch: {
      usePolling: true // Docker 환경에서 파일 변경 감지
    }
  }
})
