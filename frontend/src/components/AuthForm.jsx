import { AUTH_MODES } from '../constants/authModes'
import { PRIMARY_BUTTON_CLASS } from '../constants/classNames'
import { useAuthForm } from '../hooks/useAuthForm'
import TextField from './TextField'

export default function AuthForm({ mode, onSignedIn }) {
  const { values, showPassword, error, busy, handleChange, togglePassword, submit } = useAuthForm(
    mode,
    onSignedIn,
  )
  const text = AUTH_MODES[mode]

  return (
    <form onSubmit={submit} noValidate className="mt-4 space-y-4">
      <TextField
        label={text.usernameLabel}
        hint={text.usernameHint}
        name="username"
        value={values.username}
        onChange={handleChange}
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={text.usernameLimit}
        required
        autoFocus
      />
      {mode === 'register' && (
        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
          maxLength={254}
          required
        />
      )}
      <TextField
        label="Password"
        hint={text.passwordHint}
        name="password"
        type={showPassword ? 'text' : 'password'}
        value={values.password}
        onChange={handleChange}
        autoComplete={text.passwordAutoComplete}
        autoCapitalize="none"
        spellCheck={false}
        maxLength={128}
        required
      />
      <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={showPassword}
          onChange={togglePassword}
          className="size-5 accent-ink"
        />
        Show password
      </label>

      <div role="alert">
        {error && <p className="rounded-lg border border-berry p-3 text-sm">{error}</p>}
      </div>

      <button
        type="submit"
        aria-disabled={busy}
        className={`${PRIMARY_BUTTON_CLASS} w-full`}
      >
        {busy ? text.busy : text.title}
      </button>
    </form>
  )
}
