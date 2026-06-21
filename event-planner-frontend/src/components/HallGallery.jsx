import { HALLS, HALL_BY_ID } from '../data/halls'
import { t } from '../utils/i18n'
import { useLanguage } from '../utils/useLanguage'

function HallGallery({ selectedHallId, onSelectHall }) {
  const language = useLanguage()
  const active =
    HALL_BY_ID[selectedHallId] || {
      id: selectedHallId,
      title: selectedHallId || 'Dining room',
      tagline:
        'This ticket uses a custom room name. Choose one of our halls below to align the preview and dropdown.',
      image: HALLS[0].image,
      alt: 'Placeholder dining space',
    }

  return (
    <div className="hall-gallery" aria-live="polite">
      <div className="hall-gallery__header">
        <h2 className="hall-gallery__title">{t(language, 'previewRoom')}</h2>
        <p className="hall-gallery__subtitle">{t(language, 'previewRoomHint')}</p>
      </div>

      <div className="hall-gallery__hero">
        <img
          className="hall-gallery__hero-img"
          src={active.image}
          alt={active.alt}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
        <div className="hall-gallery__hero-caption">
          <span className="hall-gallery__hero-name">{active.title}</span>
          <p className="hall-gallery__hero-tagline">{active.tagline}</p>
        </div>
      </div>

      <ul className="hall-gallery__thumbs">
        {HALLS.map((hall) => {
          const isSelected = hall.id === selectedHallId
          return (
            <li key={hall.id} className="hall-gallery__thumbs-item">
              <button
                type="button"
                className={
                  isSelected ? 'hall-gallery__thumb hall-gallery__thumb--active' : 'hall-gallery__thumb'
                }
                onClick={() => onSelectHall(hall.id)}
                aria-pressed={isSelected}
                aria-label={`Show ${hall.title}`}
              >
                <img
                  src={hall.image}
                  alt=""
                  className="hall-gallery__thumb-img"
                  width={400}
                  height={225}
                  loading="lazy"
                  decoding="async"
                />
                <span className="hall-gallery__thumb-label">{hall.title}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <p className="hall-gallery__credit">{t(language, 'photoCredit')}</p>
    </div>
  )
}

export default HallGallery
