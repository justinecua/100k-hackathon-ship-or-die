import { useState } from 'react'
import { createPamasko } from '../api/pamasko/createPamasko'
import { OFFLINE_ERROR } from '../constants/api'
import { EMPTY_DRAFT } from '../constants/pamasko'
import { validatePamasko } from '../utils/validatePamasko'

export function usePamaskoForm({ user, draft, onDraftChange, onSessionEnded }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [created, setCreated] = useState(null)
  const values = { ...draft, sender_name: draft.sender_name ?? user.username }

  const handleChange = ({ target }) =>
    onDraftChange((current) => ({ ...current, [target.name]: target.value }))

  const submit = async (event) => {
    event.preventDefault()
    if (busy) return

    const problem = validatePamasko(values)
    setError(problem ?? '')
    if (problem) return

    setBusy(true)

    try {
      const result = await createPamasko(values)

      if (result.session_ended) onSessionEnded()
      else if (result.error) setError(result.error)
      else {
        onDraftChange({ ...EMPTY_DRAFT, sender_name: draft.sender_name })
        setCreated(result.pamasko)
      }
    } catch {
      setError(OFFLINE_ERROR)
    } finally {
      setBusy(false)
    }
  }

  return {
    values,
    error,
    busy,
    created,
    handleChange,
    submit,
    sendAnother: () => setCreated(null),
  }
}
