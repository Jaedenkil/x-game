import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  },
  server: {
    // 新增 host 配置，允许通过局域网 IP 访问
    host: '0.0.0.0',
    port: 5173,
    strictPort: true
  }
});