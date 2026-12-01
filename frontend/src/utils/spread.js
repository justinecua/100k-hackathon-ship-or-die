import { createRandom } from './createRandom'

export function spread(width, height, gap, seed) {
  const random = createRandom(seed)
  const points = []

  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      points.push([
        Math.round(x + (random() - 0.5) * gap * 0.7),
        Math.round(y + (random() - 0.5) * gap * 0.7),
      ])
    }
  }

  return points
}
