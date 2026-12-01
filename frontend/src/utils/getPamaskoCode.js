export function getPamaskoCode(hash) {
  return new URLSearchParams(hash.replace(/^#/, '')).get('pamasko')
}
