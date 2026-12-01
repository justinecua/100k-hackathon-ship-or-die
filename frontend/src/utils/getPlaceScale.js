import { SMALLEST_PLACE_SCALE } from '../constants/zoom'

export const getPlaceScale = (scale) => Math.max(1, SMALLEST_PLACE_SCALE / scale)
