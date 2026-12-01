import { AUTH_MODES } from '../constants/authModes'
import AuthForm from './AuthForm'
import Dialog from './Dialog'

export default function AuthDialog({ mode, onModeChange, onSignedIn, onClose }) {
  const { title, switchText, switchLabel, switchTo } = AUTH_MODES[mode]

  return (
    <Dialog title={title} onClose={onClose}>
      <AuthForm key={mode} mode={mode} onSignedIn={onSignedIn} />

      <p className="mt-3 text-center text-sm">
        {switchText}{' '}
        <button
          type="button"
          onClick={() => onModeChange(switchTo)}
          className="min-h-11 cursor-pointer px-1 font-semibold underline focus-visible:outline-2 focus-visible:outline-ink"
        >
          {switchLabel}
        </button>
      </p>
    </Dialog>
  )
}
