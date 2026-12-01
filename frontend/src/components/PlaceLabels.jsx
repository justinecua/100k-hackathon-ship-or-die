import { memo } from 'react'
import { PLACES } from '../constants/places'
import { getPlaceScale } from '../utils/getPlaceScale'

const ALL_LABELS_SCALE = 0.4
const LABEL_TOP = 72

function PlaceLabels({ scale }) {
  const places = PLACES.filter(({ major }) => major || scale >= ALL_LABELS_SCALE)
  const top = LABEL_TOP * getPlaceScale(scale)

  return (
    <g
      className="cursor-pointer fill-ink stroke-snow font-sans text-[13px] font-semibold"
      strokeWidth="4"
      strokeLinejoin="round"
      paintOrder="stroke"
      textAnchor="middle"
    >
      {places.map(({ id, name, x, y }) => (
        <text
          key={id}
          data-place-id={id}
          y="12"
          transform={`translate(${x} ${y + top}) scale(${1 / scale})`}
        >
          {name}
        </text>
      ))}
    </g>
  )
}

export default memo(PlaceLabels)
