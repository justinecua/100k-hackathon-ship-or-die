import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '../constants/classNames'

export default function PamaskoMenu({ signedIn, onSend, onSent }) {
  return (
    <section
      aria-label="Pamasko"
      className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] flex gap-2"
    >
      <button type="button" onClick={() => onSend()} className={PRIMARY_BUTTON_CLASS}>
        Send a pamasko
      </button>
      {signedIn && (
        <button type="button" onClick={onSent} className={SECONDARY_BUTTON_CLASS}>
          Sent
        </button>
      )}
    </section>
  )
}
