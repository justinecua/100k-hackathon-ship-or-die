import { distanceToEdge } from './distanceToEdge'
import { isInBounds } from './isInBounds'
import { isInside } from './isInside'

export const isOpenSea = (point, lands, margin) =>
  lands.every(
    ({ points, bounds }) =>
      !isInBounds(point, bounds, margin) ||
      (!isInside(point, points) && distanceToEdge(point, points) > margin),
  )
