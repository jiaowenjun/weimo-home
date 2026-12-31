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

assert.equal(packageJson.dependencies['weimo-ui-template'], '0.4.9')
assert.equal(packageJson.dependencies['weimo-ui-core'], '0.4.0')
assert.equal(packageJson.dependencies['@base-ui/react'], '1.9.0')

console.log('home package manager contract passed')
