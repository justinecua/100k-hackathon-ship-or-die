import { distanceToLine } from './distanceToLine'

export function distanceToEdge(point, polygon) {
  return distanceToLine(point, [...polygon, polygon[0]])
}
