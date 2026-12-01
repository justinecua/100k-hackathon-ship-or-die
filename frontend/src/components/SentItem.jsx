import { SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import { useShareLink } from '../hooks/useShareLink'
import { formatDate } from '../utils/formatDate'
import { getGiftPlace } from '../utils/getGiftPlace'
import GiftIcon from './GiftIcon'

export default function SentItem({ pamasko, deleting, onDelete }) {
  const { status, copy } = useShareLink(pamasko)
  const { recipient_name, message, gift_type, created_at, opened_at } = pamasko

  return (
    <li className="rounded-lg border border-shore p-3">
      <div className="flex items-start gap-3">
        <GiftIcon type={gift_type} className="size-12 shrink-0" />
        <div className="min-w-0 text-sm wrap-anywhere">
          <h3 className="font-semibold">For {recipient_name}</h3>
          <p>
            {getGiftPlace(pamasko).name} · {formatDate(created_at)}
          </p>
          <p>{opened_at ? `Opened ${formatDate(opened_at)}` : 'Not opened yet'}</p>
        </div>
      </div>
      <p className="mt-2 text-sm whitespace-pre-wrap wrap-anywhere">{message}</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          aria-label={`Copy link for ${recipient_name}`}
          onClick={copy}
          className={`${SECONDARY_BUTTON_CLASS} flex-1`}
        >
          Copy link
        </button>
        <button
          type="button"
          aria-label={`Delete pamasko for ${recipient_name}`}
          aria-disabled={deleting}
          onClick={() => onDelete(pamasko)}
          className={`${SECONDARY_BUTTON_CLASS} flex-1`}
        >
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
      <p role="status" className="text-sm">
        {status}
      </p>
    </li>
  )
}
