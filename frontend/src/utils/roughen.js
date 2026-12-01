import { createRandom } from './createRandom'

export function roughen(points, amount, seed) {
  const random = createRandom(seed)

  return points.flatMap(([x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length]
    const middle = [
      (x + nextX) / 2 + (random() - 0.5) * 2 * amount,
      (y + nextY) / 2 + (random() - 0.5) * 2 * amount,
    ]
    return [[x, y], middle]
  })
}
