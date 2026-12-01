import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import Dialog from './Dialog'
import GiftIcon from './GiftIcon'

export default function GiftDialog({ gift, error, onRetry, onSendBack, onClose }) {
  const { recipient_name, sender_name, message, gift_type } = gift

  return (
    <Dialog title={`For ${recipient_name}`} onClose={onClose}>
      <div className="mt-4 space-y-4">
        <GiftIcon type={gift_type} className="mx-auto size-28" />

        <div aria-live="polite" className="space-y-3 wrap-anywhere">
          {message ? (
            <>
              <p className="whitespace-pre-wrap">{message}</p>
              <p className="text-sm font-semibold">From {sender_name}</p>
            </>
          ) : (
            <p className="text-sm">{error || 'Opening your pamasko…'}</p>
          )}
        </div>

        {message && (
          <button
            type="button"
            onClick={() => onSendBack({ recipient_name: sender_name })}
            className={`${PRIMARY_BUTTON_CLASS} w-full`}
          >
            Send one back
          </button>
        )}
        {error && (
          <button type="button" onClick={onRetry} className={`${SECONDARY_BUTTON_CLASS} w-full`}>
            Try again
          </button>
        )}
      </div>
    </Dialog>
  )
}
