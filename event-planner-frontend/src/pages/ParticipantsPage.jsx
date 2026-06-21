import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getParticipantsByEvent, deleteParticipant } from '../api/participantApi'
import { t } from '../utils/i18n'
import { useLanguage } from '../utils/useLanguage'
import { useToast } from '../hooks/useToast'

function ParticipantsPage() {
  const language = useLanguage()
  const { showToast } = useToast()
  const { eventId } = useParams()
  const navigate = useNavigate()

  const [participants, setParticipants] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchParticipants = async () => {
    try {
      setLoading(true)
      const res = await getParticipantsByEvent(eventId)
      setParticipants(res.data)
    } catch (error) {
      console.error('Error fetching participants:', error)
      showToast(t(language, 'loadGuestListError'), 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(t(language, 'confirmRemoveGuest'))
    if (!confirmDelete) return

    try {
      await deleteParticipant(id)
      fetchParticipants()
    } catch (error) {
      console.error('Error deleting participant:', error)
      showToast(t(language, 'removeGuestError'), 'error')
    }
  }

  useEffect(() => {
    fetchParticipants()
  }, [eventId]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="secondary-page">
      <div className="secondary-inner">
        <div className="secondary-header">
          <h2 className="secondary-title">{t(language, 'guestListTitle')}</h2>
          <button
            type="button"
            className="btn-gold"
            onClick={() => navigate(`/participants/add/${eventId}`)}
          >
            {t(language, 'addGuestBtn')}
          </button>
        </div>

        {loading ? (
          <p className="secondary-message">{t(language, 'gatheringRSVPs')}</p>
        ) : participants.length === 0 ? (
          <p className="secondary-message">{t(language, 'noGuestsTicket')}</p>
        ) : (
          <div className="secondary-list">
            {participants.map((participant) => (
              <div key={participant.id} className="secondary-card">
                <div>
                  <h3 className="secondary-card-name">{participant.name}</h3>
                  <p
                    className={
                      participant.status === 'Going'
                        ? 'secondary-card-status secondary-card-status--going'
                        : 'secondary-card-status secondary-card-status--not'
                    }
                  >
                    {participant.status === 'Going'
                      ? t(language, 'goingStatus')
                      : t(language, 'notGoingStatus')}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => handleDelete(participant.id)}
                >
                  {t(language, 'remove')}
                </button>
              </div>
            ))}
          </div>
        )}

        <button type="button" className="btn-wide-muted" onClick={() => navigate('/dashboard')}>
          {t(language, 'backToBook')}
        </button>
      </div>
    </div>
  )
}

export default ParticipantsPage
