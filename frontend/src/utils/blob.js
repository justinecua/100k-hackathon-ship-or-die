import { createRandom } from './createRandom'

export function blob([x, y], radius, seed) {
  const random = createRandom(seed)

  return Array.from({ length: 6 }, (_, index) => {
    const angle = (index / 6) * Math.PI * 2
    const reach = radius * (0.75 + random() * 0.5)
    return [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach * 0.6]
  })
}
