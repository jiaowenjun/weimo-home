import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const packageJson = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8'),
)
const frontendPackageJson = JSON.parse(
  await readFile(new URL('../../package.json', import.meta.url), 'utf8'),
)

assert.equal(
  packageJson.packageManager,
  frontendPackageJson.packageManager,
  'home packageManager must match the frontend workspace packageManager',
)

console.log('home package manager contract passed')
