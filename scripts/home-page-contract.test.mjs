import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

async function read(relativePath) {
  return readFile(new URL(relativePath, import.meta.url), 'utf8')
}

const app = await read('../src/App.tsx')
const appCss = await read('../src/App.css')
const css = await read('../src/index.css')
const html = await read('../index.html')
const viteConfig = await read('../vite.config.ts')
const packageJson = JSON.parse(await read('../package.json'))

for (const destination of [
  { name: 'Timu', href: '/timu/' },
  { name: 'Biji', href: '/biji/' },
  { name: 'UI', href: 'https://jiaowenjun.github.io/weimo-ui/' },
  { name: 'OCR Dashboard', href: '/ocr-dashboard/' },
]) {
  assert.match(app, new RegExp(`name: '${destination.name}'`))
  assert.match(app, new RegExp(`href: '${destination.href}'`))
}

assert.match(app, /aria-label="Weimo applications"/)
assert.match(app, /from 'lucide-react'/)
assert.match(app, /v\{__WEIMO_VERSION__\}/)
assert.doesNotMatch(app, /v0\.\d+\.\d+/)
assert.doesNotMatch(app, /Get started|Count is|Explore Vite|Learn more/)
assert.match(
  appCss,
  /\.home-footer\s*\{[^}]*display:\s*flex;[^}]*justify-content:\s*space-between;[^}]*flex-wrap:\s*wrap;/s,
)
assert.match(
  css,
  /^@import 'tailwindcss';\n@import 'weimo-ui\/styles\/tokens\.css';/,
)
assert.match(html, /<title>Weimo<\/title>/)
assert.match(html, /document\.documentElement\.classList\.add\('dark'\)/)
assert.equal(
  packageJson.dependencies['weimo-ui'],
  'github:jiaowenjun/weimo-ui#18e6da6b4ab1ef3eb83cb8273712cf7b3d8c566b',
)
assert.ok(packageJson.dependencies['lucide-react'])
assert.ok(packageJson.devDependencies['@tailwindcss/vite'])
assert.ok(packageJson.devDependencies.tailwindcss)
assert.match(viteConfig, /import tailwindcss from '@tailwindcss\/vite'/)
assert.match(viteConfig, /execFileSync\(\s*'cargo'/)
assert.match(viteConfig, /'metadata',\s*'--locked'/)
assert.match(viteConfig, /__WEIMO_VERSION__:\s*JSON\.stringify\(/)
assert.match(viteConfig, /tailwindcss\(\)/)

console.log('home page contract passed')
