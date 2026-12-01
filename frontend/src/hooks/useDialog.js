import { useLayoutEffect, useRef } from 'react'

export function useDialog() {
  const dialogRef = useRef(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return dialogRef
}
