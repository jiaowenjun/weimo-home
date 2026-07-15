import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/timu': {
        target: 'http://localhost:5174',
        changeOrigin: true,
        ws: true,
      },
      '/biji': {
        target: 'http://localhost:5175',
        changeOrigin: true,
        ws: true,
      },
      '/ui': {
        target: 'http://localhost:5176',
        changeOrigin: true,
        ws: true,
      },
      '/ocr': {
        target: 'http://localhost:5174',
        changeOrigin: true,
      },
    },
  },
})
