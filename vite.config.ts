import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// O site é publicado no GitHub Pages em /Curriculo/.
export default defineConfig({
  base: '/Curriculo/',
  plugins: [react()],
})
