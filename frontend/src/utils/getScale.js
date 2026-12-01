import { WORLD } from '../constants/terrain'

export function getScale(zoom, size) {
  return Math.max(size.width / WORLD.width, size.height / WORLD.height) * zoom
}
