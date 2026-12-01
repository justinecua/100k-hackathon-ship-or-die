import { post } from '../client/post'

export const register = (body) => post('/register/', body)
