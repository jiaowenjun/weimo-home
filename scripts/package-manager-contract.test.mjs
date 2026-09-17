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

assert.equal(
  packageJson.dependencies['weimo-ui'],
  'github:jiaowenjun/weimo-ui#18e6da6b4ab1ef3eb83cb8273712cf7b3d8c566b',
  'home must consume the reviewed immutable weimo-ui commit.',
)

console.log('home package manager contract passed')
