export function buildPamaskoLink(pageUrl, code) {
  const url = new URL(pageUrl)
  url.search = ''
  url.hash = `pamasko=${code}`
  return url.href
}
