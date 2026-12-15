import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dict, type Key } from './i18n'
import { AppContext } from './store'
import type { Lang } from './types'

const MAX_COMPARE = 3

function initialLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'vi'
  } catch {
    return 'vi'
  }
}

export default function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const [selected, setSelected] = useState<number[]>([])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('lang', l) } catch { /* storage unavailable */ }
  }, [])

  const toggle = useCallback((id: number) => {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < MAX_COMPARE ? [...s, id] : s))
  }, [])

  const value = useMemo(
    () => ({ lang, setLang, t: (k: Key) => dict[lang][k], selected, toggle, clear: () => setSelected([]) }),
    [lang, setLang, selected, toggle],
  )
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
