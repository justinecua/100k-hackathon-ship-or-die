import { API_URL, FALLBACK_ERROR, REQUEST_TIMEOUT } from '../../constants/api'

export async function post(path, body = {}, access = null) {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(access && { Authorization: `Bearer ${access}` }),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
  })
  const data = await response.json().catch(() => null)

  if (response.ok && data) return data
  return { ...data, error: data?.error || data?.detail || FALLBACK_ERROR, status: response.status }
}
