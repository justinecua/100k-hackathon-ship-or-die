import { useState } from 'react'
import { EMPTY_DRAFT } from '../constants/pamasko'
import { useAccount } from './useAccount'
import { useReceivedPamasko } from './useReceivedPamasko'

export function usePamaskoApp() {
  const account = useAccount()
  const received = useReceivedPamasko()
  const [view, setView] = useState(null)
  const [draft, setDraft] = useState(EMPTY_DRAFT)

  const needsLogin = (view === 'send' || view === 'sent') && !account.user
  const authMode = account.mode ?? (needsLogin ? 'login' : null)
  const dialog = received.welcoming ? 'welcome' : authMode ? 'auth' : view

  const closeDialog = () => {
    account.closeDialog()
    received.closeWelcome()
    setView(null)
  }

  const openSend = (changes = {}) => {
    setDraft((current) => ({ ...current, ...changes }))
    setView('send')
  }

  const openGift = () => {
    setView('gift')
    received.open()
  }

  const signOut = () => {
    setDraft(EMPTY_DRAFT)
    setView(null)
    return account.signOut()
  }

  return {
    account,
    received,
    dialog,
    authMode,
    draft,
    setDraft,
    closeDialog,
    openSend,
    openSent: () => setView('sent'),
    openGift,
    signOut,
  }
}
