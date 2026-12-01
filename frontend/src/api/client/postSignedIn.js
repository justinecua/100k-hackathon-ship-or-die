import { LOGIN_REQUIRED } from '../../constants/api'
import { readSession } from '../session/readSession'
import { post } from './post'
import { refreshAccessToken } from './refreshAccessToken'

export async function postSignedIn(path, body = {}) {
  const session = readSession()
  if (!session) return { error: LOGIN_REQUIRED, session_ended: true }

  const result = await post(path, body, session.access)
  if (result.status !== 401) return result

  const refreshed = await refreshAccessToken(session)
  return refreshed.error ? refreshed : post(path, body, refreshed.access)
}
