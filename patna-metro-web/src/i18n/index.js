import en from './en.js'
import hi from './hi.js'

export const translations = { en, hi }

export const defaultLanguage = 'en'

export function getText(key, language = defaultLanguage) {
  return translations[language]?.[key] ?? translations[en]?.[key] ?? key
}
