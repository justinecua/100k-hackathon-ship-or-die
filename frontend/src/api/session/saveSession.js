import { SESSION_KEY } from '../../constants/api'

export function saveSession({ access, refresh, user }) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ access, refresh, user }))
    return true
  } catch {
    return false
  }
}
