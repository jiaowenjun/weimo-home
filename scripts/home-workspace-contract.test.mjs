import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const workspaceManifest = await readFile(
  new URL('../../pnpm-workspace.yaml', import.meta.url),
  'utf8',
)

assert.match(
  workspaceManifest,
  /^\s+- ["']home["']$/m,
  'frontend workspace must include the home application',
)

console.log('home workspace contract passed')
