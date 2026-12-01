import { useEffect, useState } from 'react'
import { deletePamasko } from '../api/pamasko/deletePamasko'
import { getSentPamaskos } from '../api/pamasko/getSentPamaskos'
import { OFFLINE_ERROR } from '../constants/api'

export function useSentPamaskos(onSessionEnded) {
  const [pamaskos, setPamaskos] = useState(null)
  const [error, setError] = useState('')
  const [deletingCode, setDeletingCode] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    const load = async () => {
      const result = await getSentPamaskos().catch(() => ({ error: OFFLINE_ERROR }))
      if (!active) return
      if (result.session_ended) onSessionEnded()
      else if (result.error) setError(result.error)
      else setPamaskos(result.pamaskos)
    }

    load()
    return () => {
      active = false
    }
  }, [attempt])

  const retry = () => {
    setError('')
    setAttempt((current) => current + 1)
  }

  const remove = async ({ code, recipient_name }) => {
    if (deletingCode) return
    if (!window.confirm(`Delete the pamasko for ${recipient_name}? Its link will stop working.`)) {
      return
    }

    setError('')
    setDeletingCode(code)
    const result = await deletePamasko(code).catch(() => ({ error: OFFLINE_ERROR }))
    setDeletingCode(null)

    if (result.session_ended) onSessionEnded()
    else if (result.error && !result.not_found) setError(result.error)
    else setPamaskos((current) => current.filter((pamasko) => pamasko.code !== code))
  }

  return { pamaskos, error, deletingCode, retry, remove }
}
