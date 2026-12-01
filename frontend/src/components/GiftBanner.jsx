import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import { getGiftPlace } from '../utils/getGiftPlace'

export default function GiftBanner({ gift, onShow, onOpen }) {
  const place = getGiftPlace(gift)

  return (
    <section
      aria-label="Your pamasko"
      className="absolute top-[calc(max(1rem,env(safe-area-inset-top))+3.75rem)] right-[max(1rem,env(safe-area-inset-right))] left-[max(1rem,env(safe-area-inset-left))] rounded-xl border border-shore bg-snow p-3 text-sm text-ink sm:left-auto sm:w-64"
    >
      <h2 className="font-semibold">
        {gift.message ? 'You found your pamasko!' : 'Find your pamasko'}
      </h2>
      {!gift.message && <p className="mt-1">Clue: {place.description}</p>}
      <button
        type="button"
        onClick={gift.message ? onOpen : () => onShow(place.id)}
        className={`${gift.message ? PRIMARY_BUTTON_CLASS : SECONDARY_BUTTON_CLASS} mt-2 w-full`}
      >
        {gift.message ? 'Read it again' : 'Show me'}
      </button>
    </section>
  )
}
