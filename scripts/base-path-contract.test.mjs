import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

async function read(relativePath) {
  return readFile(new URL(relativePath, import.meta.url), 'utf8')
}

const applications = [
  {
    name: 'home',
    base: '/',
    config: await read('../vite.config.ts'),
    html: await read('../index.html'),
  },
  {
    name: 'timu',
    base: '/timu/',
    config: await read('../../../../weimo-timu/frontend/web/vite.config.ts'),
    html: await read('../../../../weimo-timu/frontend/web/index.html'),
  },
  {
    name: 'biji',
    base: '/biji/',
    config: await read('../../../../weimo-biji/frontend/web/vite.config.ts'),
    html: await read('../../../../weimo-biji/frontend/web/index.html'),
  },
]

for (const application of applications) {
  assert.match(
    application.config,
    new RegExp(`base: ['"]${application.base}['"]`),
    `${application.name} must use the ${application.base} Vite base path`,
  )
  assert.match(
    application.html,
    /href=["']%BASE_URL%favicon\.svg["']/,
    `${application.name} favicon must follow its Vite base path`,
  )
}

console.log('frontend base path contract passed')
