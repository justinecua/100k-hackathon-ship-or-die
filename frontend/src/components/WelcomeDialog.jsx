import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import Dialog from './Dialog'
import GiftIcon from './GiftIcon'

export default function WelcomeDialog({ gift, problem, onRetry, onClose }) {
  const title = gift
    ? `May pamasko ka, ${gift.recipient_name}!`
    : problem
      ? "We couldn't find your pamasko"
      : 'Looking for your pamasko…'

  return (
    <Dialog title={title} onClose={onClose}>
      <div className="mt-4 space-y-4">
        <div aria-live="polite" className="space-y-4 text-sm wrap-anywhere">
          {gift && (
            <>
              <GiftIcon type={gift.gift_type} className="mx-auto size-28" />
              <p>
                {gift.sender_name} hid a gift for you somewhere on the map. Follow the clue to find
                it!
              </p>
            </>
          )}
          {problem && <p>{problem.message}</p>}
        </div>

        {problem?.canRetry && (
          <button type="button" onClick={onRetry} className={`${PRIMARY_BUTTON_CLASS} w-full`}>
            Try again
          </button>
        )}
        {(gift || problem) && (
          <button
            type="button"
            onClick={onClose}
            className={`${gift ? PRIMARY_BUTTON_CLASS : SECONDARY_BUTTON_CLASS} w-full`}
          >
            {gift ? 'Find my pamasko' : 'Explore the map'}
          </button>
        )}
      </div>
    </Dialog>
  )
}
