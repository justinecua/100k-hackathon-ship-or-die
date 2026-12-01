import { useId } from 'react'
import { FIELD_CLASS } from '../constants/classNames'
import { PLACES } from '../constants/places'

export default function PlaceField({ value, onChange }) {
  const id = useId()

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        Hiding place
      </label>
      <select
        id={id}
        name="place_id"
        value={value}
        onChange={onChange}
        className={`${FIELD_CLASS} h-11`}
      >
        {PLACES.map((place) => (
          <option key={place.id} value={place.id}>
            {place.name}
          </option>
        ))}
      </select>
    </div>
  )
}
