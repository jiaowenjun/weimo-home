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

assert.deepEqual(
  Array.from(app.matchAll(/href: '([^']+)'/g), (match) => match[1]),
  ['https://weimo.ink/douban', 'https://weimo.ink/kxzd-dataset'],
)

assert.match(app, /icon: 'douban'/)
assert.match(appCss, /^\.application-link__icon--douban\s*\{[^}]*douban\.svg/m)
assert.match(appCss, /^html\.dark \.application-link__icon--douban\s*\{[^}]*douban-white\.svg/m)

assert.match(app, /from '@\/components\/weimo\/mini-site'/)
assert.doesNotMatch([app, css, appCss].join('\n'), /weimo-ui-(?:core|template)|weimo\/_internal/)
const githubLink = app.match(/<a\s+className="github-link"[^>]*>/)?.[0]
assert.ok(githubLink)
assert.match(githubLink, /target="_blank"/)
assert.match(githubLink, /rel="noopener noreferrer"/)
assert.match(appCss, /\.github-link:focus-visible\s*\{[^}]*outline:/)
assert.match(appCss, /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*github-link/)
assert.match(app, /theme=\{theme\}/)
assert.match(app, /onThemeChange=\{setTheme\}/)
assert.match(app, /document\.documentElement\.classList\.toggle\(/)
assert.match(app, /<MiniSite\s/)
assert.match(app, /siteName="维摩客"/)
assert.match(app, /topBarLeading=\{[^}]*home-brand__mark[^}]*维摩客/)
assert.match(appCss, /mask: url\('\/favicon\.svg'\)/)
assert.match(favicon, /<title>维摩客/)
assert.match(app, /topBarActions=\{<GitHubLink \/>\}/)
assert.match(githubLink, /href="https:\/\/github\.com\/jiaowenjun\/weimo-home"/)
assert.match(githubLink, /aria-label="[^"]*GitHub[^"]*"/)
assert.match(app, /headline="宽大，雅静，尊严"/)
assert.match(app, /subheadline="维摩客，让 App 不再感官过载。"/)
assert.match(app, /aria-label="维摩客应用"/)
assert.match(app, /from 'lucide-react'/)
assert.match(app, /v\{__WEIMO_VERSION__\}/)
assert.doesNotMatch(app, /v0\.\d+\.\d+/)
assert.doesNotMatch(app, /Get started|Count is|Explore Vite|Learn more/)
assert.match(
  appCss,
  /\.home-footer\s*\{[^}]*display:\s*flex;[^}]*justify-content:\s*space-between;[^}]*flex-wrap:\s*wrap;/s,
)
assert.match(css, /^@import 'tailwindcss';/)
assert.doesNotMatch(css, /weimo-ui-template/)
assert.match(css, /color-scheme: light;/)
assert.match(css, /html\.dark\s*\{[^}]*color-scheme: dark;/)
assert.match(html, /<title>维摩客<\/title>/)
assert.match(html, /document\.documentElement\.classList\.add\('dark'\)/)
assert.ok(packageJson.dependencies['lucide-react'])
assert.ok(packageJson.devDependencies['@tailwindcss/vite'])
assert.ok(packageJson.devDependencies.tailwindcss)
assert.match(viteConfig, /import tailwindcss from '@tailwindcss\/vite'/)
assert.match(viteConfig, /tailwindcss\(\)/)

console.log('home page contract passed')
