import { createContext, useContext } from 'react'
import type { Key } from './i18n'
import type { Lang } from './types'

export interface AppState {
  lang: Lang
  setLang: (l: Lang) => void
  t: (k: Key) => string
  selected: number[]
  toggle: (id: number) => void
  clear: () => void
}

export const AppContext = createContext<AppState | null>(null)

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <Providers>')
  return ctx
}
