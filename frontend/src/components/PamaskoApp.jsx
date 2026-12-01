import { usePamaskoApp } from '../hooks/usePamaskoApp'
import AccountMenu from './AccountMenu'
import AuthDialog from './AuthDialog'
import GiftDialog from './GiftDialog'
import SendDialog from './SendDialog'
import SentDialog from './SentDialog'
import WelcomeDialog from './WelcomeDialog'
import WorldMap from './WorldMap'

export default function PamaskoApp() {
  const {
    account,
    received,
    dialog,
    authMode,
    draft,
    setDraft,
    closeDialog,
    openSend,
    openSent,
    openGift,
    signOut,
  } = usePamaskoApp()
  const { user, setMode, signIn, endSession } = account
  const { gift, problem, openError, retry, open } = received

  return (
    <>
      <WorldMap
        gift={gift}
        signedIn={Boolean(user)}
        onOpenGift={openGift}
        onSend={openSend}
        onSent={openSent}
      />
      <AccountMenu
        user={user}
        onLogin={() => setMode('login')}
        onRegister={() => setMode('register')}
        onLogout={signOut}
      />

      {dialog === 'welcome' && (
        <WelcomeDialog gift={gift} problem={problem} onRetry={retry} onClose={closeDialog} />
      )}
      {dialog === 'auth' && (
        <AuthDialog
          mode={authMode}
          onModeChange={setMode}
          onSignedIn={signIn}
          onClose={closeDialog}
        />
      )}
      {dialog === 'send' && (
        <SendDialog
          user={user}
          draft={draft}
          onDraftChange={setDraft}
          onSessionEnded={endSession}
          onClose={closeDialog}
        />
      )}
      {dialog === 'sent' && (
        <SentDialog onSend={openSend} onSessionEnded={endSession} onClose={closeDialog} />
      )}
      {dialog === 'gift' && gift && (
        <GiftDialog
          gift={gift}
          error={openError}
          onRetry={open}
          onSendBack={openSend}
          onClose={closeDialog}
        />
      )}
    </>
  )
}
