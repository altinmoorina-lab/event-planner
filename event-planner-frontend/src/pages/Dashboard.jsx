import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { HALLS, getHallPreview } from '../data/halls'
import { t } from '../utils/i18n'
import { useLanguage } from '../utils/useLanguage'
import { useToast } from '../hooks/useToast'

const HERO_SNAPS = HALLS.slice(0, 3).map((h) => ({
  src: h.image,
  alt: h.alt,
  caption: h.title,
}))

function IconCalendar() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconSpark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3l1.2 4.2L17 8l-3.8 2.2L12 14l-1.2-3.8L7 8l3.8-1L12 3zM5 16l.6 2.1L8 19l-2.4 1.4L5 22l-.6-1.6L2 19l2.4-1.4L5 16zM19 14l.6 2.1L22 17l-2.4 1.4-.6 1.6-.6-1.6L15 17l2.4-1.4L19 14z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  )
}

function IconUsers() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm14 10v-2a4 4 0 00-3-3.87M15 3.13a4 4 0 010 7.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function statusPillClass(raw) {
  if (raw === 'Pending') return 'status-pill status-pill--pending'
  if (raw === 'Cancelled') return 'status-pill status-pill--cancelled'
  return 'status-pill status-pill--reserved'
}

function rawStatusForFilter(event) {
  return event.status || 'Reserved'
}

function translateStatus(lang, raw) {
  if (raw === 'Pending') return t(lang, 'statusPending')
  if (raw === 'Cancelled') return t(lang, 'statusCancelled')
  return t(lang, 'statusReserved')
}

function translateRsvp(lang, status) {
  if (status === 'Not Going') return t(lang, 'notGoingStatus')
  return t(lang, 'goingStatus')
}

function Dashboard() {
  const language = useLanguage()
  const { showToast } = useToast()
  const user = JSON.parse(localStorage.getItem('user'))
  const navigate = useNavigate()

  const [events, setEvents] = useState([])
  const [participants, setParticipants] = useState({})
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchEventsAndParticipants()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const fetchEventsAndParticipants = async () => {
    try {
      setLoading(true)

      const res = await axios.get('http://localhost:5000/api/events')
      setEvents(res.data)

      const participantsMap = {}

      for (const event of res.data) {
        try {
          const participantRes = await axios.get(
            `http://localhost:5000/api/participants/${event._id}`
          )
          participantsMap[event._id] = participantRes.data
        } catch {
          participantsMap[event._id] = []
        }
      }

      setParticipants(participantsMap)
      setErrorMessage('')
    } catch (error) {
      setErrorMessage(error.response?.data?.message || t(language, 'loadFailed'))
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteEvent = async (id) => {
    const ok = window.confirm(t(language, 'confirmDeleteReservation'))
    if (!ok) return

    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`)

      setEvents((prev) => prev.filter((event) => event._id !== id))

      setParticipants((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    } catch (error) {
      showToast(error.response?.data?.message || t(language, 'errorDeleteReservation'), 'error')
    }
  }

  const handleGoToAddParticipant = (eventId) => {
    navigate(`/participants/add/${eventId}`)
  }

  const handleViewParticipants = (eventId) => {
    navigate(`/participants/${eventId}`)
  }

  const handleDeleteParticipant = async (participantId, eventId) => {
    const ok = window.confirm(t(language, 'confirmDeleteGuest'))
    if (!ok) return

    try {
      await axios.delete(`http://localhost:5000/api/participants/delete/${participantId}`)

      setParticipants((prev) => ({
        ...prev,
        [eventId]: (prev[eventId] || []).filter((p) => p.id !== participantId),
      }))
    } catch (error) {
      showToast(error.response?.data?.message || t(language, 'errorDeleteGuest'), 'error')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')
  }

  const filteredEvents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return events.filter((event) => {
      const st = rawStatusForFilter(event)
      if (activeFilter !== 'all' && st !== activeFilter) return false
      if (!q) return true
      const hay = [
        event.title,
        event.customerName,
        event.hallName,
        event.location,
        event.description,
        event.notes,
        event.eventType,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [events, activeFilter, searchTerm])

  const totalEvents = events.length

  const upcomingEvents = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    return events.filter((event) => event.date >= today).length
  }, [events])

  const totalParticipants = useMemo(() => {
    return Object.values(participants).reduce((sum, list) => sum + list.length, 0)
  }, [participants])

  const displayName = user?.name || 'Host'

  return (
    <div className="dashboard-page dashboard-page--lush">
      <div className="dashboard-glow" aria-hidden />
      <div className="dashboard-grain" aria-hidden />

      <div className="dashboard-container">
        <section className="dashboard-hero" aria-label="Tableside">
          <div className="dashboard-hero__grid">
            <div>
              <p className="dashboard-hero__eyebrow">Tableside</p>
              <h2 className="dashboard-hero__title">{t(language, 'reservationBook')}</h2>
              <p className="dashboard-hero__lede">{t(language, 'dashboardTagline')}</p>

              <div className="dashboard-hero__polaroids">
                {HERO_SNAPS.map((snap) => (
                  <figure key={snap.src} className="polaroid">
                    <img
                      className="polaroid__img"
                      src={snap.src}
                      alt={snap.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="polaroid__cap">{snap.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="dashboard-hero__ribbon" aria-hidden>
              <div className="dashboard-hero__ribbon-inner">
                <p className="dashboard-hero__ribbon-kicker">Chef&apos;s notes</p>
                <p className="dashboard-hero__ribbon-text">
                  {t(language, 'reservationBookDesc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="topbar topbar--dashboard">
          <div>
            <h1>{t(language, 'welcomeBack', { name: displayName })}</h1>
            <p>{t(language, 'dashboardTagline')}</p>
          </div>

          <div className="topbar-actions">
            <Link to="/create-event" className="btn btn-secondary btn-gold-outline">
              {t(language, 'newReservation')}
            </Link>
            <Link to="/settings" className="btn btn-secondary">
              {t(language, 'settings')}
            </Link>
            <button type="button" onClick={handleLogout} className="btn btn-danger">
              {t(language, 'logout')}
            </button>
          </div>
        </div>

        <div className="overview-grid overview-grid--rich">
          <div className="overview-card overview-card--rich">
            <div className="overview-card__icon" aria-hidden>
              <IconCalendar />
            </div>
            <p className="overview-label">{t(language, 'totalReservations')}</p>
            <h3 className="overview-value">{totalEvents}</h3>
          </div>

          <div className="overview-card overview-card--rich">
            <div className="overview-card__icon" aria-hidden>
              <IconSpark />
            </div>
            <p className="overview-label">{t(language, 'upcomingSeatings')}</p>
            <h3 className="overview-value">{upcomingEvents}</h3>
          </div>

          <div className="overview-card overview-card--rich">
            <div className="overview-card__icon" aria-hidden>
              <IconUsers />
            </div>
            <p className="overview-label">{t(language, 'totalCovers')}</p>
            <h3 className="overview-value">{totalParticipants}</h3>
          </div>
        </div>

        <div className="events-panel events-panel--lush">
          <div className="events-header">
            <div>
              <h2>{t(language, 'reservationBook')}</h2>
              <p>{t(language, 'reservationBookDesc')}</p>
            </div>
          </div>

          <div className="events-tools">
            <label className="events-search">
              <span className="sr-only">{t(language, 'searchEvents')}</span>
              <input
                type="search"
                className="events-search__input"
                placeholder={t(language, 'searchEvents')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </label>

            <div className="filter-chips" role="group" aria-label="Filters">
              {[
                { id: 'all', label: t(language, 'filterAll') },
                { id: 'Reserved', label: t(language, 'filterReserved') },
                { id: 'Pending', label: t(language, 'filterPending') },
                { id: 'Cancelled', label: t(language, 'filterCancelled') },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={
                    activeFilter === chip.id
                      ? 'filter-chip filter-chip--active'
                      : 'filter-chip'
                  }
                  onClick={() => setActiveFilter(chip.id)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="loading-text">{t(language, 'polishingBook')}</p>
          ) : errorMessage ? (
            <p className="message">{errorMessage}</p>
          ) : events.length === 0 ? (
            <div className="empty-state">
              <h3>{t(language, 'emptyBookTitle')}</h3>
              <p>{t(language, 'emptyBookDesc')}</p>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="empty-state">
              <h3>{t(language, 'noMatches')}</h3>
            </div>
          ) : (
            <div className="events-grid events-grid--lush">
              {filteredEvents.map((event) => {
                const raw = rawStatusForFilter(event)
                const hall = getHallPreview(event.hallName)

                return (
                  <article key={event._id} className="event-card event-card--lush">
                    <div className="event-card__media">
                      <img
                        src={hall.image}
                        alt={hall.alt}
                        className="event-card__media-img"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="event-card__media-scrim" />
                    </div>

                    <div className="event-card__body">
                      <div className="event-card-header">
                        <div>
                          <h3 className="event-card-title">{event.title}</h3>
                          <div className={statusPillClass(raw)}>{translateStatus(language, raw)}</div>
                        </div>

                        <div className="event-type-label">
                          {event.eventType || t(language, 'privateDining')}
                        </div>
                      </div>

                      <div className="event-meta">
                        <p className="event-meta-item">
                          <span>{t(language, 'guestOfHonor')}</span>{' '}
                          {event.customerName || '—'}
                        </p>
                        <p className="event-meta-item">
                          <span>{t(language, 'date')}</span> {event.date}
                        </p>
                        <p className="event-meta-item">
                          <span>{t(language, 'timeLabel')}</span>{' '}
                          {event.time || '—'}
                        </p>
                        <p className="event-meta-item">
                          <span>{t(language, 'hall')}</span> {event.hallName || '—'}
                        </p>
                        <p className="event-meta-item">
                          <span>{t(language, 'location')}</span> {event.location}
                        </p>
                        <p className="event-meta-item">
                          <span>{t(language, 'covers')}</span> {event.guestCount ?? 0}
                        </p>
                      </div>

                      <div style={{ marginBottom: '14px' }}>
                        <p className="section-label">{t(language, 'menuNotes')}</p>
                        <p className="event-description">
                          {event.description || t(language, 'noNotes')}
                        </p>
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <p className="section-label">{t(language, 'specialRequests')}</p>
                        <p className="event-description">
                          {event.notes || t(language, 'noRequests')}
                        </p>
                      </div>

                      <div
                        className="event-actions"
                        style={{
                          marginBottom: '16px',
                          gap: '10px',
                          display: 'flex',
                          flexWrap: 'wrap',
                        }}
                      >
                        <Link to={`/edit-event/${event._id}`} className="btn btn-secondary">
                          {t(language, 'edit')}
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(event._id)}
                          className="btn btn-danger"
                        >
                          {t(language, 'delete')}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleGoToAddParticipant(event._id)}
                          className="btn btn-primary"
                        >
                          {t(language, 'addGuest')}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleViewParticipants(event._id)}
                          className="btn btn-secondary"
                        >
                          {t(language, 'viewGuestList')}
                        </button>
                      </div>

                      <div className="guest-list-divider">
                        <h4 className="guest-list-title">
                          {t(language, 'guestList')} ({(participants[event._id] || []).length})
                        </h4>

                        {(participants[event._id] || []).length === 0 ? (
                          <p className="loading-text">{t(language, 'noGuestsYet')}</p>
                        ) : (
                          <div style={{ display: 'grid', gap: '10px' }}>
                            {(participants[event._id] || []).map((participant) => (
                              <div key={participant.id} className="guest-row">
                                <div>
                                  <div className="guest-row-name">{participant.name}</div>

                                  <div
                                    className={
                                      participant.status === 'Going'
                                        ? 'guest-status--going'
                                        : 'guest-status--not'
                                    }
                                  >
                                    {t(language, 'rsvp')}{' '}
                                    {translateRsvp(language, participant.status)}
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteParticipant(participant.id, event._id)
                                  }
                                  className="btn btn-danger"
                                >
                                  {t(language, 'remove')}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
