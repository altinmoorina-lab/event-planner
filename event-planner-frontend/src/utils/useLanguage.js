import { useEffect, useState } from 'react'
import { getLanguage } from './preferences'

export function useLanguage() {
  const [language, setLanguage] = useState(getLanguage())

  useEffect(() => {
    const sync = () => setLanguage(getLanguage())
    window.addEventListener('preferences-updated', sync)
    return () => window.removeEventListener('preferences-updated', sync)
  }, [])

  return language
}
