import { useId } from 'react'
import { FIELD_CLASS } from '../constants/classNames'

export default function TextField({ label, hint, ...props }) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <input
        {...props}
        id={id}
        aria-describedby={hint ? hintId : undefined}
        className={`${FIELD_CLASS} h-11`}
      />
      {hint && (
        <p id={hintId} className="mt-1 text-sm">
          {hint}
        </p>
      )}
    </div>
  )
}
