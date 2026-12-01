import { clampView } from './clampView'
import { getScale } from './getScale'

export function panView(view, size, deltaX, deltaY) {
  const current = clampView(view, size)
  const scale = getScale(current.zoom, size)

  return clampView(
    { ...current, x: current.x - deltaX / scale, y: current.y - deltaY / scale },
    size,
  )
}
