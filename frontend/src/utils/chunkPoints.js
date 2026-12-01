const CHUNK_SIZE = 1800

export function chunkPoints(points) {
  const chunks = new Map()

  points.forEach((point) => {
    const key = `${Math.floor(point[0] / CHUNK_SIZE)}-${Math.floor(point[1] / CHUNK_SIZE)}`
    if (!chunks.has(key)) chunks.set(key, [])
    chunks.get(key).push(point)
  })

  return [...chunks.values()]
}
