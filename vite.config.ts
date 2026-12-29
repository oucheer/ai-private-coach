import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'

export default defineConfig({
  // 相对资源路径：支持根目录或子目录部署
  base: './',
  plugins: [vue()],
  server: {
    host: process.env.HOST || '0.0.0.0',
    port: Number(process.env.PORT) || 3000,
    strictPort: false,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, 'index.html'),
        interview: path.resolve(__dirname, 'interview.html'),
        onsite: path.resolve(__dirname, 'onsite.html'),
        online: path.resolve(__dirname, 'online.html'),
        qa: path.resolve(__dirname, 'qa.html'),
        scenarios: path.resolve(__dirname, 'scenarios.html'),
        scenario: path.resolve(__dirname, 'scenario.html'),
        assistant: path.resolve(__dirname, 'assistant.html'),
        deliverables: path.resolve(__dirname, 'deliverables.html'),
        interfaces: path.resolve(__dirname, 'interfaces.html'),
        'course-carousel': path.resolve(__dirname, 'course-carousel.html'),
        faq: path.resolve(__dirname, 'faq.html'),
      },
    },
  },
})
