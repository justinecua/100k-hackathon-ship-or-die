import { SESSION_KEY } from '../../constants/api'

export function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY))
    return session?.access && session.refresh && session.user ? session : null
  } catch {
    return null
  }
}
