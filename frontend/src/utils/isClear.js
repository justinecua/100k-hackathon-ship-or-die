import { PLACES } from '../constants/places'
import { MOUNTAINS, RIVERS, ROADS } from '../constants/terrain'
import { distanceToLine } from './distanceToLine'
import { isNearLake } from './isNearLake'

export const isClear = ([x, y], lakes, margin) =>
  !isNearLake([x, y], lakes, margin) &&
  RIVERS.every((river) => distanceToLine([x, y], river) > margin + 40) &&
  ROADS.every((road) => distanceToLine([x, y], road) > margin) &&
  PLACES.every((place) => Math.hypot(place.x - x, place.y - y) > 190) &&
  MOUNTAINS.every((mountain) => Math.hypot(mountain[0] - x, mountain[1] - y) > 120)
