import { readSession } from '../session/readSession'
import { saveSession } from '../session/saveSession'
import { post } from './post'

export async function refreshAccessToken(session) {
  const result = await post('/refresh-token/', { refresh: session.refresh })

  if (!result.error && readSession()?.refresh === session.refresh) {
    saveSession({ ...session, access: result.access })
  }
  return result
}
