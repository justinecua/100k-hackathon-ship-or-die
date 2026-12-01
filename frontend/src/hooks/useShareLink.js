import { useState } from 'react'
import { buildPamaskoLink } from '../utils/buildPamaskoLink'

export function useShareLink({ code, recipient_name }) {
  const [status, setStatus] = useState('')
  const link = buildPamaskoLink(window.location.href, code)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setStatus('Link copied')
    } catch {
      setStatus("Couldn't copy the link. Select it and copy it yourself.")
    }
  }

  const share = async () => {
    setStatus('')
    try {
      await navigator.share({ text: `May pamasko ka, ${recipient_name}!`, url: link })
    } catch (error) {
      if (error.name !== 'AbortError') setStatus("Couldn't share the link. Copy it instead.")
    }
  }

  return { link, status, copy, share, canShare: Boolean(navigator.share) }
}
