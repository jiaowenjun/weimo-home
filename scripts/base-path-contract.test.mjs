import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { loadConfigFromFile } from 'vite'

const { config } = await loadConfigFromFile({ command: 'build', mode: 'production' })
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))

assert.equal(config.base, '/')
assert.match(html, /href=["']%BASE_URL%favicon\.svg["']/)
assert.equal(JSON.parse(config.define.__WEIMO_VERSION__), process.env.WEIMO_VERSION || pkg.version)
