import { useEffect, useRef } from 'react'

export function useAccountFocus(username) {
  const menuRef = useRef(null)
  const previous = useRef(username)

  useEffect(() => {
    if (previous.current === username) return
    previous.current = username
    if (document.activeElement === document.body) menuRef.current.focus({ preventScroll: true })
  }, [username])

  return menuRef
}
