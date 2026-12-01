import { WORLD } from '../constants/terrain'
import { MAX_ZOOM, MIN_ZOOM } from '../constants/zoom'
import { clamp } from './clamp'
import { getScale } from './getScale'

export function clampView(view, size) {
  const zoom = clamp(view.zoom, MIN_ZOOM, MAX_ZOOM)
  const scale = getScale(zoom, size)
  const halfWidth = Math.min(size.width / scale / 2, WORLD.width / 2)
  const halfHeight = Math.min(size.height / scale / 2, WORLD.height / 2)

  return {
    x: clamp(view.x, halfWidth, WORLD.width - halfWidth),
    y: clamp(view.y, halfHeight, WORLD.height - halfHeight),
    zoom,
  }
}
