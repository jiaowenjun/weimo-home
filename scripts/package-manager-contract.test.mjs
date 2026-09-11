import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const packageJson = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8'),
)
const workspacePackageJson = JSON.parse(
  await readFile(new URL('../../../../package.json', import.meta.url), 'utf8'),
)

assert.equal(
  packageJson.packageManager,
  workspacePackageJson.packageManager,
  'home packageManager must match the repository workspace packageManager',
)

console.log('home package manager contract passed')
