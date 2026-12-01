import { distanceToEdge } from './distanceToEdge'
import { isInBounds } from './isInBounds'
import { isInside } from './isInside'

export const isOnLand = (point, lands, margin) =>
  lands.some(
    ({ points, bounds }) =>
      isInBounds(point, bounds, 0) &&
      isInside(point, points) &&
      distanceToEdge(point, points) > margin,
  )
