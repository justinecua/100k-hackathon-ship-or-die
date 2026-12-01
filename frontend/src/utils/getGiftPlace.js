import { PLACES } from '../constants/places'
import { findPlace } from './findPlace'

export const getGiftPlace = (gift) => findPlace(gift.place_id) ?? PLACES[0]
