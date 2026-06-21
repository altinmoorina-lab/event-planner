import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router-dom'
import HallGallery from '../components/HallGallery'
import { t } from '../utils/i18n'
import { useLanguage } from '../utils/useLanguage'

function EditEvent() {
  const { id } = useParams()
  const language = useLanguage()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    eventType: 'Wedding',
    customerName: '',
    time: '',
    guestCount: '',
    hallName: 'Main Hall',
    notes: '',
    status: 'Reserved'
  })

  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/events')
        const foundEvent = res.data.find((event) => event._id === id)

        if (foundEvent) {
          setFormData({
            title: foundEvent.title || '',
            date: foundEvent.date || '',
            location: foundEvent.location || '',
            description: foundEvent.description || '',
            eventType: foundEvent.eventType || 'Wedding',
            customerName: foundEvent.customerName || '',
            time: foundEvent.time || '',
            guestCount: foundEvent.guestCount || '',
            hallName: foundEvent.hallName || 'Main Hall',
            notes: foundEvent.notes || '',
            status: foundEvent.status || 'Reserved'
          })
        } else {
          setMessage(t(language, 'notFound'))
        }
      } catch (error) {
        setMessage(error.response?.data?.message || t(language, 'loadError'))
      }
    }

    fetchEvent()
  }, [id, language])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleHallPick = (hallName) => {
    setFormData((prev) => ({ ...prev, hallName: hallName }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const payload = {
        ...formData,
        guestCount: Number(formData.guestCount) || 0
      }

      const res = await axios.put(`http://localhost:5000/api/events/${id}`, payload)
      setMessage(res.data.message || t(language, 'updatedOk'))

      setTimeout(() => {
        navigate('/dashboard')
      }, 800)
    } catch (error) {
      setMessage(error.response?.data?.message || t(language, 'updateError'))
    }
  }

  return (
    <div className="form-page">
      <div className="form-page-container">
        <Link to="/dashboard" className="back-link">
          {t(language, 'backLink')}
        </Link>

        <div className="form-header">
          <h1>{t(language, 'editReservationTitle')}</h1>
          <p>{t(language, 'editReservationDesc')}</p>
        </div>

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t(language, 'occasion')}</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="Wedding">{t(language, 'wedding')}</option>
                  <option value="Engagement">{t(language, 'engagement')}</option>
                  <option value="Birthday">{t(language, 'birthday')}</option>
                  <option value="Business Dinner">{t(language, 'businessDinner')}</option>
                  <option value="Family Gathering">{t(language, 'familyGathering')}</option>
                  <option value="Other">{t(language, 'other')}</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">{t(language, 'primaryGuest')}</label>
                <input
                  type="text"
                  name="customerName"
                  placeholder={t(language, 'exPrimaryGuest')}
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t(language, 'reservationTitle')}</label>
              <input
                type="text"
                name="title"
                placeholder={t(language, 'reservationTitle')}
                value={formData.title}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t(language, 'dateLabel')}</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t(language, 'time')}</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t(language, 'diningHall')}</label>
                <select
                  name="hallName"
                  value={formData.hallName}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="Main Hall">Main Hall</option>
                  <option value="Garden Hall">Garden Hall</option>
                  <option value="VIP Hall">VIP Hall</option>
                  <option value="Terrace Hall">Terrace Hall</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">{t(language, 'guestCount')}</label>
                <input
                  type="number"
                  name="guestCount"
                  placeholder={t(language, 'guestCount')}
                  value={formData.guestCount}
                  onChange={handleChange}
                  required
                  className="form-input"
                  min="1"
                />
              </div>
            </div>

            <HallGallery selectedHallId={formData.hallName} onSelectHall={handleHallPick} />

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t(language, 'locationLabel')}</label>
                <input
                  type="text"
                  name="location"
                  placeholder={t(language, 'locationLabel')}
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t(language, 'tableStatus')}</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="Reserved">{t(language, 'statusReserved')}</option>
                  <option value="Pending">{t(language, 'statusPending')}</option>
                  <option value="Cancelled">{t(language, 'statusCancelled')}</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t(language, 'occasionNotes')}</label>
              <textarea
                name="description"
                placeholder={t(language, 'occasionNotesPh')}
                value={formData.description}
                onChange={handleChange}
                className="form-textarea"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t(language, 'allergiesNotes')}</label>
              <textarea
                name="notes"
                placeholder={t(language, 'allergiesNotesPh')}
                value={formData.notes}
                onChange={handleChange}
                className="form-textarea"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {t(language, 'updateBook')}
              </button>
            </div>

            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditEvent
