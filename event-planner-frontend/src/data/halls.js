/**
 * Curated preview imagery for each dining hall (Unsplash — editorial use).
 * Keys must match <option value="..."> on reservation forms.
 */
export const HALLS = [
  {
    id: 'Main Hall',
    title: 'Main Hall',
    tagline: 'Grand ballroom energy—chandeliers, dance floor, and seating for large celebrations.',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80',
    alt: 'Elegant banquet hall with round tables and warm lighting',
  },
  {
    id: 'Garden Hall',
    title: 'Garden Hall',
    tagline: 'Glass walls, greenery, and soft daylight—perfect for brunches and garden parties.',
    image:
      'https://www.realweddings.com.au/media/CACHE/images/showcases/gardens-house/gardens-house-marquee_jjJHWzl/942eb5c916978a4ac18acd877abe08c8.jpg',
    alt: 'Bright event space with plants and natural light',
  },
  {
    id: 'VIP Hall',
    title: 'VIP Hall',
    tagline: 'Intimate leather banquettes, dimmable sconces, and a dedicated sommelier station.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
    alt: 'Upscale restaurant interior with set tables',
  },
  {
    id: 'Terrace Hall',
    title: 'Terrace Hall',
    tagline: 'Open-air skyline views, heaters for cool nights, and space for cocktails at sunset.',
    image:
      'https://i0.wp.com/myold-2c8e1b99-3f8d-49d6-b62f-41b6b7764b1f.s3.amazonaws.com/wp-content/uploads/2024/08/28131429/VIP-RW49-pix-ORIG_2184.jpg?fit=1000,667&ssl=1',
    alt: 'Rooftop terrace dining with city lights',
  },
]

export const HALL_BY_ID = Object.fromEntries(HALLS.map((h) => [h.id, h]))

/** Preview for dashboards and cards when hall name matches curated list */
export function getHallPreview(hallId) {
  return HALL_BY_ID[hallId] || HALLS[0]
}
