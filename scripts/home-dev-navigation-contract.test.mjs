import assert from 'node:assert/strict'
import { loadConfigFromFile } from 'vite'

const { config } = await loadConfigFromFile({ command: 'serve', mode: 'development' })
const { port, strictPort, proxy } = config.server

assert.equal(port, 5173)
assert.equal(strictPort, true)
assert.deepEqual(Object.keys(proxy), ['/timu', '/biji', '/ocr-dashboard', '/ocr'])
for (const [route, targetPort] of [
  ['/timu', 5174],
  ['/biji', 5175],
  ['/ocr-dashboard', 5177],
  ['/ocr', 8010],
]) {
  assert.equal(proxy[route].target, `http://localhost:${targetPort}`)
  assert.equal(proxy[route].changeOrigin, true)
  assert.equal(Boolean(proxy[route].ws), route !== '/ocr')
}
