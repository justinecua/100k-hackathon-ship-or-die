import { useEffect, useRef } from 'react'

export function useCardFocus(placeId) {
  const cardRef = useRef(null)

  useEffect(() => {
    cardRef.current.focus({ preventScroll: true })
  }, [placeId])

  return cardRef
}
