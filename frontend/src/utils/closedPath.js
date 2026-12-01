export function closedPath(points) {
  const count = points.length
  const at = (index) => points[(index + count) % count]
  const format = (value) => value.toFixed(1)

  const curves = points.map((point, index) => {
    const previous = at(index - 1)
    const next = at(index + 1)
    const afterNext = at(index + 2)
    const values = [
      point[0] + (next[0] - previous[0]) / 6,
      point[1] + (next[1] - previous[1]) / 6,
      next[0] - (afterNext[0] - point[0]) / 6,
      next[1] - (afterNext[1] - point[1]) / 6,
      next[0],
      next[1],
    ]
    return `C${values.map(format).join(' ')}`
  })

  return `M${points[0].map(format).join(' ')} ${curves.join(' ')}Z`
}
