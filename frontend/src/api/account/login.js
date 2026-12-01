import { post } from '../client/post'

export const login = (body) => post('/login/', body)
