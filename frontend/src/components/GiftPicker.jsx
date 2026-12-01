import { GIFT_DRAWINGS } from '../constants/giftDrawings'
import GiftIcon from './GiftIcon'

export default function GiftPicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">Gift</legend>
      <div className="mt-1 grid grid-cols-3 gap-2">
        {Object.entries(GIFT_DRAWINGS).map(([type, { name }]) => (
          <label
            key={type}
            className="flex cursor-pointer flex-col items-center rounded-lg border border-rock p-2 text-sm has-checked:border-ink has-checked:bg-shallow has-checked:font-semibold has-focus-visible:outline-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name="gift_type"
              value={type}
              checked={value === type}
              onChange={onChange}
              className="sr-only"
            />
            <GiftIcon type={type} className="size-12" />
            {name}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
