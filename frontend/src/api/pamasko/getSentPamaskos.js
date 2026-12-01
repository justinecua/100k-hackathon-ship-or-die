import { postSignedIn } from '../client/postSignedIn'

export const getSentPamaskos = () => postSignedIn('/sent-pamaskos/')
