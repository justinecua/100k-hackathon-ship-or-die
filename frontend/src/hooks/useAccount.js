import { useEffect, useState } from 'react'
import { getMyAccount } from '../api/account/getMyAccount'
import { logout } from '../api/account/logout'
import { clearSession } from '../api/session/clearSession'
import { readSession } from '../api/session/readSession'
import { saveSession } from '../api/session/saveSession'
import { SESSION_KEY } from '../constants/api'

export function useAccount() {
  const [user, setUser] = useState(() => readSession()?.user ?? null)
  const [mode, setMode] = useState(null)

  const endSession = () => {
    clearSession()
    setUser(null)
  }

  useEffect(() => {
    const session = readSession()
    if (!session) return

    const checkSession = async () => {
      const result = await getMyAccount().catch(() => null)
      if (!result?.session_ended || readSession()?.refresh !== session.refresh) return
      endSession()
    }

    checkSession()
  }, [])

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === SESSION_KEY || event.key === null) setUser(readSession()?.user ?? null)
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const signIn = (session) => {
    saveSession(session)
    setUser(session.user)
    setMode(null)
  }

  const signOut = async () => {
    const session = readSession()
    endSession()
    if (session) await logout(session.refresh).catch(() => null)
  }

  return {
    user,
    mode,
    setMode,
    signIn,
    signOut,
    endSession,
    closeDialog: () => setMode(null),
  }
}
