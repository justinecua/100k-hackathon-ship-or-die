import { useAccountFocus } from '../hooks/useAccountFocus'

const buttonClass =
  'h-11 shrink-0 cursor-pointer px-4 text-sm font-semibold transition-colors hover:bg-shallow focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink'

export default function AccountMenu({ user, onLogin, onRegister, onLogout }) {
  const menuRef = useAccountFocus(user?.username)

  return (
    <section
      ref={menuRef}
      tabIndex={-1}
      aria-label="Account"
      className="absolute top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] flex max-w-[calc(100%-2rem)] items-center overflow-hidden rounded-xl border border-shore bg-snow text-ink outline-none focus-visible:outline-2 focus-visible:outline-ink sm:max-w-64"
    >
      <p role="status" className={user ? 'min-w-0 truncate pl-4 text-sm' : 'sr-only'}>
        {user && (
          <>
            <span className="sr-only">Logged in as </span>
            {user.username}
          </>
        )}
      </p>
      {user ? (
        <button type="button" onClick={onLogout} className={buttonClass}>
          Log out
        </button>
      ) : (
        <>
          <button type="button" onClick={onLogin} className={buttonClass}>
            Log in
          </button>
          <button type="button" onClick={onRegister} className={buttonClass}>
            Register
          </button>
        </>
      )}
    </section>
  )
}
