import { MAX_ZOOM, MIN_ZOOM } from '../constants/zoom'
import { clamp } from './clamp'
import { clampView } from './clampView'
import { getScale } from './getScale'

export function zoomView(view, size, factor, point) {
  const current = clampView(view, size)
  const zoom = clamp(current.zoom * factor, MIN_ZOOM, MAX_ZOOM)
  const before = getScale(current.zoom, size)
  const after = getScale(zoom, size)
  const offsetX = point.x - size.width / 2
  const offsetY = point.y - size.height / 2

  return clampView(
    {
      x: current.x + offsetX / before - offsetX / after,
      y: current.y + offsetY / before - offsetY / after,
      zoom,
    },
    size,
  )
}
