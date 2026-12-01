import { GIFT_DRAWINGS } from '../constants/giftDrawings'

export default function GiftIcon({ type, className }) {
  const { Drawing } = GIFT_DRAWINGS[type] ?? GIFT_DRAWINGS.box

  return (
    <svg viewBox="-45 -45 90 90" className={className} aria-hidden="true">
      <Drawing />
    </svg>
  )
}
