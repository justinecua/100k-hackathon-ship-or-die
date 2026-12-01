import { useId } from 'react'
import { FIELD_CLASS } from '../constants/classNames'
import { MAX_MESSAGE_LENGTH } from '../constants/pamasko'

export default function MessageField({ value, onChange }) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        Message
      </label>
      <textarea
        id={id}
        name="message"
        rows="3"
        value={value}
        onChange={onChange}
        maxLength={MAX_MESSAGE_LENGTH}
        required
        aria-describedby={hintId}
        className={`${FIELD_CLASS} block py-2`}
      />
      <p id={hintId} className="mt-1 text-sm">
        {value.length} of {MAX_MESSAGE_LENGTH}. Anyone with the link can read this, so don't include
        private information.
      </p>
    </div>
  )
}
