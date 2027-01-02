import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const packageJson = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8'),
)

assert.match(packageJson.packageManager, /^pnpm@11\.9\.0\+/)
const lock = await readFile(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8')
const legacy = /weimo-ui-(?:core|template)|@base-ui\/react/
assert.doesNotMatch(JSON.stringify(packageJson), legacy)
assert.doesNotMatch(lock, legacy)
assert.deepEqual(Object.keys(packageJson.dependencies).sort(), ['lucide-react', 'react', 'react-dom'])

const registry = JSON.parse(
  await readFile(new URL('../components.json', import.meta.url), 'utf8'),
)
assert.equal(registry.registries['@weimo'], 'https://weimo.ink/one/r/0.1.0/{name}.json')
assert.equal(registry.aliases.components, '@/components')
console.log('home package manager contract passed')
