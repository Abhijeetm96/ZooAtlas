import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('src/data/concepts/')) {
            if (/unit[1-4]Concepts/.test(id)) return 'data-concepts-1-4';
            return 'data-concepts-5-8';
          }
          if (
            id.includes('src/data/unit') ||
            id.includes('src/data/v5Modules') ||
            id.includes('src/data/glossary') ||
            id.includes('src/data/references')
          ) {
            return 'data-units';
          }
        },
      },
    },
  },
})
