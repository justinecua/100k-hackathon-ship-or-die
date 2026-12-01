import { PRIMARY_BUTTON_CLASS } from '../constants/classNames'
import { MAX_NAME_LENGTH } from '../constants/pamasko'
import GiftPicker from './GiftPicker'
import MessageField from './MessageField'
import PlaceField from './PlaceField'
import TextField from './TextField'

export default function PamaskoForm({ values, error, busy, handleChange, submit }) {
  return (
    <form onSubmit={submit} noValidate className="mt-4 space-y-4">
      <TextField
        label="Recipient's name"
        name="recipient_name"
        value={values.recipient_name}
        onChange={handleChange}
        autoComplete="off"
        maxLength={MAX_NAME_LENGTH}
        required
        autoFocus
      />
      <TextField
        label="Your name"
        name="sender_name"
        value={values.sender_name}
        onChange={handleChange}
        autoComplete="name"
        maxLength={MAX_NAME_LENGTH}
        required
      />
      <MessageField value={values.message} onChange={handleChange} />
      <GiftPicker value={values.gift_type} onChange={handleChange} />
      <PlaceField value={values.place_id} onChange={handleChange} />

      <div role="alert">
        {error && <p className="rounded-lg border border-berry p-3 text-sm">{error}</p>}
      </div>

      <button type="submit" aria-disabled={busy} className={`${PRIMARY_BUTTON_CLASS} w-full`}>
        {busy ? 'Hiding your pamasko…' : 'Hide pamasko and get link'}
      </button>
    </form>
  )
}
