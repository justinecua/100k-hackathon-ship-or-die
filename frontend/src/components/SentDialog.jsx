import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'
import { useSentPamaskos } from '../hooks/useSentPamaskos'
import Dialog from './Dialog'
import SentItem from './SentItem'

export default function SentDialog({ onSend, onSessionEnded, onClose }) {
  const { pamaskos, error, deletingCode, retry, remove } = useSentPamaskos(onSessionEnded)

  return (
    <Dialog title="Sent pamasko" onClose={onClose}>
      <div className="mt-4 space-y-4">
        <button
          type="button"
          onClick={() => onSend()}
          className={`${PRIMARY_BUTTON_CLASS} w-full`}
        >
          Send a pamasko
        </button>

        <div role="alert">
          {error && <p className="rounded-lg border border-berry p-3 text-sm">{error}</p>}
        </div>
        {error && !pamaskos && (
          <button type="button" onClick={retry} className={`${SECONDARY_BUTTON_CLASS} w-full`}>
            Try again
          </button>
        )}

        <p role="status" className="text-sm">
          {!pamaskos && !error && 'Loading…'}
          {pamaskos?.length === 0 && "You haven't sent any pamasko yet."}
        </p>

        {pamaskos?.length > 0 && (
          <ul className="space-y-3">
            {pamaskos.map((pamasko) => (
              <SentItem
                key={pamasko.code}
                pamasko={pamasko}
                deleting={deletingCode === pamasko.code}
                onDelete={remove}
              />
            ))}
          </ul>
        )}
      </div>
    </Dialog>
  )
}
