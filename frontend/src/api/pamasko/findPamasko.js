import { post } from '../client/post'

export const findPamasko = (code) => post('/find-pamasko/', { code })
