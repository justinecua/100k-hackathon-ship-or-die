import { postSignedIn } from '../client/postSignedIn'

export const createPamasko = (body) => postSignedIn('/create-pamasko/', body)
