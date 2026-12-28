import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { ui } from '../data/content.js'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'portfolio-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'id') return saved
    } catch {
      // Storage diblokir browser: lanjut pakai bahasa browser.
    }
    // Default to Indonesian for id-* browsers, English otherwise.
    return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Storage diblokir: pilihan bahasa tidak disimpan.
    }
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'id' : 'en'))
  }, [])

  const t = ui[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
