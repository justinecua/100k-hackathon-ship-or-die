import { usePamaskoForm } from '../hooks/usePamaskoForm'
import Dialog from './Dialog'
import PamaskoForm from './PamaskoForm'
import SharePanel from './SharePanel'

export default function SendDialog({ user, draft, onDraftChange, onSessionEnded, onClose }) {
  const { created, sendAnother, ...form } = usePamaskoForm({
    user,
    draft,
    onDraftChange,
    onSessionEnded,
  })

  return (
    <Dialog title={created ? 'Your pamasko is hidden!' : 'Send a pamasko'} onClose={onClose}>
      {created ? (
        <SharePanel pamasko={created} onSendAnother={sendAnother} />
      ) : (
        <PamaskoForm {...form} />
      )}
    </Dialog>
  )
}
