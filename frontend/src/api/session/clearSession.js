import { SESSION_KEY } from '../../constants/api'

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    return
  }
}
