import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

async function read(relativePath) {
  return readFile(new URL(relativePath, import.meta.url), 'utf8')
}

const app = await read('../src/App.tsx')
const appCss = await read('../src/App.css')
const css = await read('../src/index.css')
const html = await read('../index.html')
const favicon = await read('../public/favicon.svg')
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

assert.match(app, /from 'weimo-ui-template\/components\/mini-site-template'/)
assert.match(app, /<MiniSiteTemplate\s/)
assert.match(app, /siteName="维摩客"/)
assert.match(app, /topBarLeading=\{[^}]*home-brand__mark[^}]*维摩客/)
assert.match(appCss, /mask: url\('\/favicon\.svg'\)/)
assert.match(favicon, /<title>维摩客/)
assert.match(app, /topBarActions=\{<GitHubLink \/>\}/)
assert.match(app, /href="https:\/\/github\.com\/jiaowenjun\/weimo-home"/)
assert.match(app, /aria-label="[^"]*GitHub[^"]*"/)
assert.match(app, /headline="宽大，雅静，尊严"/)
assert.match(app, /subheadline="AI时代，需要不让人感官过载的软件"/)
assert.match(app, /aria-label="维摩客应用"/)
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
  /^@import 'tailwindcss';\n@import 'weimo-ui-template\/styles\/base\.css';/,
)
assert.match(html, /<title>维摩客<\/title>/)
assert.match(html, /document\.documentElement\.classList\.add\('dark'\)/)
assert.ok(packageJson.dependencies['lucide-react'])
assert.ok(packageJson.devDependencies['@tailwindcss/vite'])
assert.ok(packageJson.devDependencies.tailwindcss)
assert.match(viteConfig, /import tailwindcss from '@tailwindcss\/vite'/)
assert.match(viteConfig, /execFileSync\(\s*'cargo'/)
assert.match(viteConfig, /'metadata',\s*'--locked'/)
assert.match(viteConfig, /__WEIMO_VERSION__:\s*JSON\.stringify\(/)
assert.match(viteConfig, /tailwindcss\(\)/)

console.log('home page contract passed')
