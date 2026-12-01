import { useId } from 'react'
import { useDialog } from '../hooks/useDialog'

export default function Dialog({ title, onClose, children }) {
  const dialogRef = useDialog()
  const titleId = useId()

  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-xl border border-shore bg-snow p-5 text-ink backdrop:bg-ink/40"
    >
      <h2 id={titleId} className="pr-11 text-xl font-semibold wrap-anywhere">
        {title}
      </h2>

      {children}

      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-shallow focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
      >
        <svg
          viewBox="0 0 20 20"
          className="size-5 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M5 5l10 10M15 5L5 15" />
        </svg>
      </button>
    </dialog>
  )
}
