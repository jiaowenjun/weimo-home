import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

async function read(relativePath) {
  return readFile(new URL(relativePath, import.meta.url), 'utf8')
}

const app = await read('../src/App.tsx')
const css = await read('../src/index.css')
const html = await read('../index.html')
const viteConfig = await read('../vite.config.ts')
const packageJson = JSON.parse(await read('../package.json'))

for (const destination of [
  { name: 'Timu', href: '/timu/' },
  { name: 'Biji', href: '/biji/' },
  { name: 'UI', href: '/ui/' },
]) {
  assert.match(app, new RegExp(`name: '${destination.name}'`))
  assert.match(app, new RegExp(`href: '${destination.href}'`))
}

assert.match(app, /aria-label="Weimo applications"/)
assert.match(app, /from 'lucide-react'/)
assert.doesNotMatch(app, /Get started|Count is|Explore Vite|Learn more/)
assert.match(
  css,
  /^@import 'tailwindcss';\n@import 'ui\/styles\/tokens\.css';/,
)
assert.match(html, /<title>Weimo<\/title>/)
assert.match(html, /document\.documentElement\.classList\.add\('dark'\)/)
assert.equal(packageJson.dependencies.ui, 'workspace:*')
assert.ok(packageJson.dependencies['lucide-react'])
assert.ok(packageJson.devDependencies['@tailwindcss/vite'])
assert.ok(packageJson.devDependencies.tailwindcss)
assert.match(viteConfig, /import tailwindcss from '@tailwindcss\/vite'/)
assert.match(viteConfig, /tailwindcss\(\)/)

console.log('home page contract passed')
