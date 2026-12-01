import { createRandom } from './createRandom'

export function scatterInCircle([centerX, centerY, radius, count], seed) {
  const random = createRandom(seed)

  return Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2
    const distance = Math.sqrt(random()) * radius
    return [
      Math.round(centerX + Math.cos(angle) * distance),
      Math.round(centerY + Math.sin(angle) * distance),
    ]
  })
}
