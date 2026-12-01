import { distanceToEdge } from './distanceToEdge'
import { isInside } from './isInside'

export const isNearLake = (point, lakes, margin) =>
  lakes.some((lake) => isInside(point, lake) || distanceToEdge(point, lake) < margin)
