import { PLACES } from '../constants/places'

export const findPlace = (id) => PLACES.find((place) => place.id === id) ?? null
