import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'
import pkg from './package.json' with { type: 'json' }

export default defineConfig({
  base: '/',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  define: {
    __WEIMO_VERSION__: JSON.stringify(process.env.WEIMO_VERSION || pkg.version),
  },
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
      '/ocr-dashboard': {
        target: 'http://localhost:5177',
        changeOrigin: true,
        ws: true,
      },
      '/ocr': {
        target: 'http://localhost:8010',
        changeOrigin: true,
      },
    },
  },
})
