import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'

const source = readFileSync(new URL('../src/components/AnalyticsConsent.tsx', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source + '\nexport { startTag, stopTag }\n', {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
}).outputText
const scripts = []
const window = { location: { origin: 'https://www.anilp.it', pathname: '/', search: '' } }
const document = { referrer: '', createElement: () => ({}), head: { appendChild: script => scripts.push(script) } }
const exports = {}
runInNewContext(compiled, { exports, require: () => ({}), window, document, URL, URLSearchParams, Date })
const commands = () => window.dataLayer.map(args => Array.from(args))
const plain = value => JSON.parse(JSON.stringify(value))
const denied = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }
const granted = { ...denied, analytics_storage: 'granted' }
assert.equal(scripts.length, 0)
assert.equal(window['ga-disable-G-W1CT9XRFY5'], true)
assert.deepEqual(plain(commands()), [['consent', 'default', denied]])
exports.stopTag()
assert.equal(scripts.length, 0)
assert.equal(commands().length, 1)
exports.startTag()
assert.equal(window['ga-disable-G-W1CT9XRFY5'], false)
assert.deepEqual(plain(commands()[1]), ['consent', 'update', granted])
assert.equal(commands()[2][0], 'js')
assert.equal(commands()[3][0], 'config')
assert.equal(commands()[3][1], 'G-W1CT9XRFY5')
assert.equal(commands()[3][2].send_page_view, false)
assert.equal(commands()[3][2].allow_google_signals, false)
assert.equal(commands()[3][2].allow_ad_personalization_signals, false)
assert.equal(scripts.length, 1)
assert.equal(scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-W1CT9XRFY5')
exports.startTag()
assert.equal(commands().length, 4)
assert.equal(scripts.length, 1)
exports.stopTag()
assert.equal(window['ga-disable-G-W1CT9XRFY5'], true)
assert.deepEqual(plain(commands()[4]), ['consent', 'update', denied])
exports.startTag()
assert.equal(window['ga-disable-G-W1CT9XRFY5'], false)
assert.deepEqual(plain(commands()[5]), ['consent', 'update', granted])
assert.equal(scripts.length, 1)
console.log('GA4 Basic Consent Mode: default, opt-in, duplicate prevention, withdrawal and re-opt-in passed.')
