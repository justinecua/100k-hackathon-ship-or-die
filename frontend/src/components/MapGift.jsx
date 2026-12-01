import { memo } from 'react'
import { GIFT_DRAWINGS } from '../constants/giftDrawings'
import { getGiftPlace } from '../utils/getGiftPlace'

const GIFT_OFFSET = 115

function MapGift({ gift, giftScale }) {
  const { x, y } = getGiftPlace(gift)
  const { Drawing } = GIFT_DRAWINGS[gift.gift_type] ?? GIFT_DRAWINGS.box

  return (
    <g
      data-gift={gift.code}
      className="cursor-pointer"
      transform={`translate(${x + GIFT_OFFSET} ${y + 10}) scale(${giftScale})`}
    >
      <rect x="-42" y="-45" width="84" height="88" className="fill-transparent" />
      <ellipse cy="36" rx="38" ry="8" className="fill-gold" />
      <Drawing />
    </g>
  )
}

export default memo(MapGift)
