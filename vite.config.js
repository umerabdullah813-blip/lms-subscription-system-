import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // For GitHub Pages, update base to your repository name
  // Example: base: '/your-repo-name/'
  base: '/',
})
