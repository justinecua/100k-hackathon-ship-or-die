import { PLACES } from './places'

export const MAX_NAME_LENGTH = 40
export const MAX_MESSAGE_LENGTH = 200
export const EMPTY_DRAFT = {
  recipient_name: '',
  sender_name: null,
  message: '',
  gift_type: 'box',
  place_id: PLACES[0].id,
}
