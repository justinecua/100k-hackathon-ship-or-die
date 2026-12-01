import { memo } from 'react'
import { PLACE_DRAWINGS } from '../constants/placeDrawings'
import { PLACES } from '../constants/places'

function MapPlaces({ placeScale, showAll, selectedId, focusedId }) {
  const places = PLACES.filter(
    ({ id, major }) => showAll || major || id === selectedId || id === focusedId,
  )

  return places.map(({ id, type, x, y }) => {
    const Drawing = PLACE_DRAWINGS[type] ?? PLACE_DRAWINGS.village
    const base =
      id === selectedId || id === focusedId ? 'fill-gold' : 'fill-drift group-hover:fill-shore'
    const outline = id === focusedId ? 'stroke-ink' : 'stroke-none'

    return (
      <g
        key={id}
        data-place-id={id}
        className="group cursor-pointer"
        transform={`translate(${x} ${y}) scale(${placeScale})`}
      >
        <rect x="-100" y="-130" width="200" height="205" className="fill-transparent" />
        <ellipse cy="50" rx="100" ry="22" className={`${base} ${outline}`} strokeWidth="6" />
        <Drawing />
      </g>
    )
  })
}

export default memo(MapPlaces)
