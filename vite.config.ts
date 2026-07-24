import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'

type CargoMetadata = {
  packages: Array<{
    source: string | null
    version: string
  }>
}

function readWeimoVersion() {
  const manifestPath = fileURLToPath(
    new URL('../../backend/Cargo.toml', import.meta.url),
  )
  const metadata = JSON.parse(
    execFileSync(
      'cargo',
      [
        'metadata',
        '--locked',
        '--format-version',
        '1',
        '--no-deps',
        '--manifest-path',
        manifestPath,
      ],
      { encoding: 'utf8' },
    ),
  ) as CargoMetadata
  const versions = new Set(
    metadata.packages
      .filter((cargoPackage) => cargoPackage.source === null)
      .map((cargoPackage) => cargoPackage.version),
  )
  const [version] = versions

  if (!version || versions.size !== 1) {
    throw new Error('Weimo workspace packages must share one version')
  }

  return version
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  define: {
    __WEIMO_VERSION__: JSON.stringify(readWeimoVersion()),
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
      '/ui': {
        target: 'http://localhost:5176',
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
