import { en, zh } from './locales.js'
import { zhHK } from './locales.zh-HK.js'

/** Locale service surface shared by the legacy bilingual and current hosts. */
interface DshOpsLocale {
  addLanguage?(language: { id: 'zh-HK'; label: string; fallback: 'zh' }): () => void
  register(namespace: 'dshOps', dictionaries: { en: typeof en; zh: typeof zh }): () => void
  register(namespace: 'dshOps', dictionaries: { en: typeof en; zh: typeof zh; 'zh-HK': typeof zhHK }): () => void
}

/**
 * Register the operations dictionaries on both host generations.
 *
 * Hosts without `addLanguage` only know English and Simplified Chinese, so the
 * legacy two-dictionary call stays byte-for-byte compatible. Current hosts get
 * the selectable Traditional Chinese (Hong Kong) language plus its dictionary.
 * A language id occupied by another contributor is left untouched; our
 * dictionary is still registered and removed with this plugin.
 */
export function registerDshOpsLocales(locale: unknown): () => void {
  const service = locale as DshOpsLocale
  if (typeof service.addLanguage !== 'function') {
    return service.register('dshOps', { en, zh })
  }
  let disposeLanguage: (() => void) | undefined
  try {
    disposeLanguage = service.addLanguage({ id: 'zh-HK', label: '繁體中文（香港）', fallback: 'zh' })
  } catch (error) {
    console.warn('dsh-ops-compat: could not add the zh-HK language entry; keeping dictionary registration:', error)
  }
  let disposeDictionaries: () => void
  try {
    disposeDictionaries = service.register('dshOps', { en, zh, 'zh-HK': zhHK })
  } catch (error) {
    disposeLanguage?.()
    throw error
  }
  return () => {
    disposeDictionaries()
    disposeLanguage?.()
  }
}
