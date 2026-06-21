import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { t } from '../utils/i18n'
import { useLanguage } from '../utils/useLanguage'

function Login() {
  const language = useLanguage()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setMessage(res.data.message || t(language, 'loginSuccess'))

      setTimeout(() => {
        navigate('/dashboard')
      }, 800)
    } catch (error) {
      setMessage(error.response?.data?.message || t(language, 'loginFailed'))
    }
  }

  return (
    <div className="page-center">
      <div className="auth-shell">
        <div className="auth-left">
          <span className="auth-badge">{t(language, 'badgeTableside')}</span>
          <h1>{t(language, 'loginLeftTitle')}</h1>
          <p>{t(language, 'loginLeftBody')}</p>
        </div>

        <div className="auth-right">
          <div className="auth-card">
            <h2>{t(language, 'staffLogin')}</h2>
            <p className="auth-subtitle">{t(language, 'loginSubtitle')}</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">{t(language, 'email')}</label>
                <input
                  type="email"
                  name="email"
                  placeholder={t(language, 'emailPlaceholder')}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t(language, 'password')}</label>
                <input
                  type="password"
                  name="password"
                  placeholder={t(language, 'passwordPlaceholder')}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                {t(language, 'login')}
              </button>

              {message && <p className="message">{message}</p>}
            </form>

            <p className="auth-footer">
              {t(language, 'noAccount')} <Link to="/register">{t(language, 'createOne')}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
