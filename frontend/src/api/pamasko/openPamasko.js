import { post } from '../client/post'

export const openPamasko = (code) => post('/open-pamasko/', { code })
