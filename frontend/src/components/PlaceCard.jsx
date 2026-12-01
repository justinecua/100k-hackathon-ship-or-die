import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import { PLACE_DRAWINGS } from '../constants/placeDrawings'
import { useCardFocus } from '../hooks/useCardFocus'

export default function PlaceCard({ place, giftIsHere, onOpenGift, onSend, onClose }) {
  const { id, name, type, description } = place
  const cardRef = useCardFocus(id)
  const Drawing = PLACE_DRAWINGS[type] ?? PLACE_DRAWINGS.village

  return (
    <section
      ref={cardRef}
      tabIndex={-1}
      aria-labelledby="place-name"
      aria-describedby="place-description"
      className="absolute right-[calc(max(1rem,env(safe-area-inset-right))+3.75rem)] bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] rounded-xl border border-shore bg-snow p-4 text-ink outline-none sm:top-[max(1rem,env(safe-area-inset-top))] sm:right-auto sm:bottom-auto sm:w-80"
    >
      <div className="flex items-center gap-3 pr-9">
        <svg
          viewBox="-100 -135 200 205"
          className="size-16 shrink-0 rounded-lg bg-shallow p-1.5"
          aria-hidden="true"
        >
          <Drawing />
        </svg>
        <h2 id="place-name" className="min-w-0 text-lg leading-tight font-semibold">
          {name}
        </h2>
      </div>

      <p id="place-description" className="mt-3 text-sm leading-relaxed">
        {description}
      </p>

      <div className="mt-3 space-y-2">
        {giftIsHere && (
          <button
            type="button"
            onClick={onOpenGift}
            className={`${PRIMARY_BUTTON_CLASS} w-full`}
          >
            Open your pamasko
          </button>
        )}
        <button
          type="button"
          onClick={() => onSend({ place_id: id })}
          className={`${SECONDARY_BUTTON_CLASS} w-full`}
        >
          Hide a pamasko here
        </button>
      </div>

      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-1 right-1 grid size-11 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-shallow focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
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
    </section>
  )
}
