import { useState } from 'react'
import { login } from '../api/account/login'
import { register } from '../api/account/register'
import { OFFLINE_ERROR } from '../constants/api'
import { validateAccount } from '../utils/validateAccount'

export function useAuthForm(mode, onSignedIn) {
  const [values, setValues] = useState({ username: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleChange = ({ target }) =>
    setValues((current) => ({ ...current, [target.name]: target.value }))

  const togglePassword = () => setShowPassword((shown) => !shown)

  const submit = async (event) => {
    event.preventDefault()
    if (busy) return

    const problem = validateAccount(mode, values)
    setError(problem ?? '')
    if (problem) return

    const username = values.username.trim()
    const { password } = values
    setBusy(true)

    try {
      const result =
        mode === 'register'
          ? await register({ username, email_address: values.email.trim(), password })
          : await login({ username, password })

      if (result.error) setError(result.error)
      else onSignedIn(result)
    } catch {
      setError(OFFLINE_ERROR)
    } finally {
      setBusy(false)
    }
  }

  return { values, showPassword, error, busy, handleChange, togglePassword, submit }
}
