import { post } from '../client/post'

export const logout = (refresh) => post('/logout/', { refresh })
