/** Traditional Chinese (Hong Kong) dictionaries and dual-generation registration. */
import { en, zh } from '../lib/client/locales.js'
import { zhHK } from '../lib/client/locales.zh-HK.js'
import { registerDshOpsLocales } from '../lib/client/locales-register.js'
import { assert, report, test } from './lib/harness.mjs'

const placeholders = text => [...text.matchAll(/\{[^{}]+\}/g)].map(match => match[0]).sort()

await test('zh-HK covers every English key and preserves every placeholder', () => {
  assert.deepEqual(Object.keys(zhHK).sort(), Object.keys(en).sort())
  for (const key of Object.keys(en)) {
    assert.equal(typeof zhHK[key], 'string', `${key} has a translation`)
    assert.ok(zhHK[key].length > 0, `${key} is not empty`)
    assert.deepEqual(placeholders(zhHK[key]), placeholders(en[key]), `${key} placeholders`)
    assert.deepEqual(placeholders(zhHK[key]), placeholders(zh[key]), `${key} matches zh placeholders`)
  }
  assert.notEqual(zhHK.defaultPresetAction, zh.defaultPresetAction, 'Hong Kong wording is localized')
})

await test('current hosts add the language entry and register all three dictionaries', () => {
  const calls = []
  let languageDisposed = false
  let dictionariesDisposed = false
  const locale = {
    addLanguage(input) {
      calls.push(['language', input])
      return () => { languageDisposed = true }
    },
    register(namespace, dictionaries) {
      calls.push(['dictionaries', namespace, dictionaries])
      return () => { dictionariesDisposed = true }
    },
  }
  const dispose = registerDshOpsLocales(locale)
  assert.deepEqual(calls[0], ['language', { id: 'zh-HK', label: '繁體中文（香港）', fallback: 'zh' }])
  assert.equal(calls[1][0], 'dictionaries')
  assert.equal(calls[1][1], 'dshOps')
  assert.deepEqual(Object.keys(calls[1][2]).sort(), ['en', 'zh', 'zh-HK'])
  assert.equal(calls[1][2]['zh-HK'], zhHK)
  dispose()
  assert.equal(dictionariesDisposed, true)
  assert.equal(languageDisposed, true)
})

await test('legacy hosts without addLanguage keep the original bilingual registration', () => {
  let registered
  let disposed = false
  const locale = {
    register(namespace, dictionaries) {
      registered = { namespace, dictionaries }
      return () => { disposed = true }
    },
  }
  const dispose = registerDshOpsLocales(locale)
  assert.equal(registered.namespace, 'dshOps')
  assert.deepEqual(Object.keys(registered.dictionaries).sort(), ['en', 'zh'])
  assert.equal(registered.dictionaries.en, en)
  assert.equal(registered.dictionaries.zh, zh)
  dispose()
  assert.equal(disposed, true)
})

await test('an occupied zh-HK language id is owned elsewhere while our dictionary is cleaned up', () => {
  let dictionariesDisposed = false
  const originalWarn = console.warn
  console.warn = () => {}
  try {
    const locale = {
      addLanguage() { throw new Error('locale "zh-HK" is already registered') },
      register(_namespace, dictionaries) {
        assert.ok(dictionaries['zh-HK'])
        return () => { dictionariesDisposed = true }
      },
    }
    const dispose = registerDshOpsLocales(locale)
    dispose()
    assert.equal(dictionariesDisposed, true)
  } finally {
    console.warn = originalWarn
  }
})

await test('dictionary registration failure rolls back a language added by this plugin', () => {
  let languageDisposed = false
  const locale = {
    addLanguage() { return () => { languageDisposed = true } },
    register() { throw new Error('duplicate dshOps dictionary') },
  }
  assert.throws(() => registerDshOpsLocales(locale), /duplicate dshOps dictionary/)
  assert.equal(languageDisposed, true)
})

report('locale-zh-hk')
