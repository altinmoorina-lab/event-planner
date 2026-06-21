import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../utils/useLanguage'
import { t } from '../utils/i18n'
import { getTheme, setLanguage, setTheme } from '../utils/preferences'

function Settings() {
  const language = useLanguage()
  const [theme, setThemeState] = useState(getTheme)

  useEffect(() => {
    const sync = () => setThemeState(getTheme())
    window.addEventListener('preferences-updated', sync)
    return () => window.removeEventListener('preferences-updated', sync)
  }, [])

  return (
    <div className="form-page">
      <div className="form-page-container">
        <Link to="/dashboard" className="back-link">
          {t(language, 'backDashboard')}
        </Link>

        <div className="form-header">
          <h1>{t(language, 'settingsTitle')}</h1>
          <p>{t(language, 'settingsDesc')}</p>
        </div>

        <div className="form-card settings-card">
          <div className="form-group">
            <p className="form-label">{t(language, 'appearance')}</p>
            <div className="settings-toggle-row" role="group" aria-label={t(language, 'appearance')}>
              <button
                type="button"
                className={
                  theme === 'light'
                    ? 'settings-chip settings-chip--active'
                    : 'settings-chip'
                }
                onClick={() => {
                  setTheme('light')
                  setThemeState('light')
                }}
              >
                {t(language, 'themeLight')}
              </button>
              <button
                type="button"
                className={
                  theme === 'dark'
                    ? 'settings-chip settings-chip--active'
                    : 'settings-chip'
                }
                onClick={() => {
                  setTheme('dark')
                  setThemeState('dark')
                }}
              >
                {t(language, 'themeDark')}
              </button>
            </div>
          </div>

          <div className="form-group">
            <p className="form-label">{t(language, 'languageLabel')}</p>
            <div className="settings-toggle-row" role="group" aria-label={t(language, 'languageLabel')}>
              <button
                type="button"
                className={
                  language === 'en' ? 'settings-chip settings-chip--active' : 'settings-chip'
                }
                onClick={() => setLanguage('en')}
              >
                {t(language, 'langEnglish')}
              </button>
              <button
                type="button"
                className={
                  language === 'sq' ? 'settings-chip settings-chip--active' : 'settings-chip'
                }
                onClick={() => setLanguage('sq')}
              >
                {t(language, 'langAlbanian')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
