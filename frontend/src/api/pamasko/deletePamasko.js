import { postSignedIn } from '../client/postSignedIn'

export const deletePamasko = (code) => postSignedIn('/delete-pamasko/', { code })
