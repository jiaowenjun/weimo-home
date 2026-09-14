import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

async function read(relativePath) {
  return readFile(new URL(relativePath, import.meta.url), 'utf8')
}

const configs = [
  { name: 'home', port: 5173, source: await read('../vite.config.ts') },
  {
    name: 'timu',
    port: 5174,
    source: await read('../../../../weimo-timu/frontend/web/vite.config.ts'),
  },
  {
    name: 'biji',
    port: 5175,
    source: await read('../../../../weimo-biji/frontend/web/vite.config.ts'),
  },
  {
    name: 'ui',
    port: 5176,
    source: await read('../../../../weimo-ui/vite.config.ts'),
  },
  {
    name: 'ocr-dashboard',
    port: 5177,
    source: await read('../../../../weimo-ocr/frontend/web/vite.config.ts'),
  },
]

for (const config of configs) {
  assert.match(
    config.source,
    new RegExp(`server: \\{[\\s\\S]*?port: ${config.port},`),
    `${config.name} must use fixed development port ${config.port}`,
  )
  assert.match(
    config.source,
    /server: \{[\s\S]*?strictPort: true,/,
    `${config.name} must fail instead of silently changing its development port`,
  )
}

const homeConfig = configs[0].source
const timuAuthApi = await read('../../../../weimo-timu/frontend/web/src/features/auth/auth-api.ts')
const bijiAuthApi = await read('../../../../weimo-biji/frontend/web/src/features/auth/auth-api.ts')

assert.match(homeConfig, /proxy: \{/)

for (const [route, target] of [
  ['/timu', 'http://localhost:5174'],
  ['/biji', 'http://localhost:5175'],
  ['/ui', 'http://localhost:5176'],
  ['/ocr-dashboard', 'http://localhost:5177'],
]) {
  assert.match(homeConfig, new RegExp(`'${route}': \\{`))
  assert.match(homeConfig, new RegExp(`target: '${target}'`))
}

assert.match(homeConfig, /'\/ocr': \{/)
assert.match(homeConfig, /'\/ocr': \{[\s\S]*?target: 'http:\/\/localhost:8010'/)

assert.equal(
  homeConfig.match(/changeOrigin: true,/g)?.length,
  5,
  'each Home route proxy must preserve a valid target origin',
)
assert.equal(
  homeConfig.match(/ws: true,/g)?.length,
  4,
  'each Home application proxy must forward Vite HMR websockets',
)

for (const [name, authApi] of [
  ['timu', timuAuthApi],
  ['biji', bijiAuthApi],
]) {
  assert.match(
    authApi,
    /const DEV_API_BASE_URL = `\$\{import\.meta\.env\.BASE_URL\}api`/,
    `${name} must keep development API requests inside its application base path`,
  )
}

console.log('home development navigation contract passed')
