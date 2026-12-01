const buttonClass =
  'grid size-11 cursor-pointer place-items-center text-ink transition-colors hover:bg-shallow focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent'

export default function MapControls({ onZoomIn, onZoomOut, canZoomIn, canZoomOut }) {
  return (
    <div className="absolute right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] flex flex-col divide-y divide-drift overflow-hidden rounded-xl border border-shore bg-snow">
      <button
        type="button"
        aria-label="Zoom in"
        className={buttonClass}
        disabled={!canZoomIn}
        onClick={onZoomIn}
      >
        <svg
          viewBox="0 0 20 20"
          className="size-5 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M10 4v12M4 10h12" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Zoom out"
        className={buttonClass}
        disabled={!canZoomOut}
        onClick={onZoomOut}
      >
        <svg
          viewBox="0 0 20 20"
          className="size-5 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 10h12" />
        </svg>
      </button>
    </div>
  )
}
