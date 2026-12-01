import { useEffect, useState } from 'react'
import { findPamasko } from '../api/pamasko/findPamasko'
import { openPamasko } from '../api/pamasko/openPamasko'
import { OFFLINE_ERROR } from '../constants/api'
import { getPamaskoCode } from '../utils/getPamaskoCode'

export function useReceivedPamasko() {
  const [code, setCode] = useState(() => getPamaskoCode(window.location.hash))
  const [attempt, setAttempt] = useState(0)
  const [gift, setGift] = useState(null)
  const [problem, setProblem] = useState(null)
  const [openError, setOpenError] = useState('')
  const [welcoming, setWelcoming] = useState(code !== null)

  useEffect(() => {
    const handleHashChange = () => {
      const nextCode = getPamaskoCode(window.location.hash)
      setCode(nextCode)
      setGift(null)
      setProblem(null)
      setOpenError('')
      setWelcoming(nextCode !== null)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (code === null) return undefined
    let active = true

    const load = async () => {
      const result = await findPamasko(code).catch(() => ({ error: OFFLINE_ERROR }))
      if (!active) return
      if (result.error) setProblem({ message: result.error, canRetry: !result.not_found })
      else setGift(result.pamasko)
    }

    load()
    return () => {
      active = false
    }
  }, [code, attempt])

  const retry = () => {
    setProblem(null)
    setAttempt((current) => current + 1)
  }

  const open = async () => {
    if (!gift || gift.message) return
    setOpenError('')

    const result = await openPamasko(gift.code).catch(() => ({ error: OFFLINE_ERROR }))
    if (getPamaskoCode(window.location.hash) !== gift.code) return
    if (result.error) setOpenError(result.error)
    else setGift(result.pamasko)
  }

  return {
    gift,
    problem,
    openError,
    welcoming,
    retry,
    open,
    closeWelcome: () => setWelcoming(false),
  }
}
