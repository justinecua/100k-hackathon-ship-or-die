import { PLACES } from '../constants/places'

export default function PlaceList({ onOpen, onFocus, onBlur }) {
  return (
    <section className="sr-only top-0 left-0" aria-label="Places on the map">
      <ul>
        {PLACES.map(({ id, name }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onOpen(id)}
              onFocus={() => onFocus(id)}
              onBlur={onBlur}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
