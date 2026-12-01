import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import { useShareLink } from '../hooks/useShareLink'
import GiftIcon from './GiftIcon'
import TextField from './TextField'

export default function SharePanel({ pamasko, onSendAnother }) {
  const { link, status, copy, share, canShare } = useShareLink(pamasko)

  return (
    <div className="mt-4 space-y-4">
      <GiftIcon type={pamasko.gift_type} className="mx-auto size-24" />
      <p className="text-sm wrap-anywhere">
        Send this link to {pamasko.recipient_name}. They don't need an account to open it.
      </p>
      <TextField
        label="Pamasko link"
        value={link}
        readOnly
        onFocus={(event) => event.target.select()}
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copy} autoFocus className={`${PRIMARY_BUTTON_CLASS} flex-1`}>
          Copy link
        </button>
        {canShare && (
          <button type="button" onClick={share} className={`${SECONDARY_BUTTON_CLASS} flex-1`}>
            Share
          </button>
        )}
      </div>
      <p role="status" className="text-sm">
        {status}
      </p>
      <button
        type="button"
        onClick={onSendAnother}
        className={`${SECONDARY_BUTTON_CLASS} w-full`}
      >
        Send another
      </button>
    </div>
  )
}
