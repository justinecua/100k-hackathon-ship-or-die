import { postSignedIn } from '../client/postSignedIn'

export const getMyAccount = () => postSignedIn('/my-account/')
