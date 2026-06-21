export const THEME_KEY = 'ep_theme'
export const LANGUAGE_KEY = 'ep_language'

export function getTheme() {
  return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
}

export function getLanguage() {
  return localStorage.getItem(LANGUAGE_KEY) === 'sq' ? 'sq' : 'en'
}

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function setTheme(theme) {
  const value = theme === 'dark' ? 'dark' : 'light'
  localStorage.setItem(THEME_KEY, value)
  applyTheme(value)
  window.dispatchEvent(new Event('preferences-updated'))
}

export function setLanguage(language) {
  const value = language === 'sq' ? 'sq' : 'en'
  localStorage.setItem(LANGUAGE_KEY, value)
  window.dispatchEvent(new Event('preferences-updated'))
}

export function initPreferences() {
  applyTheme(getTheme())
}
