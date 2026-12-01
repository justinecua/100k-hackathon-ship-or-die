export function openPath(points) {
  const at = (index) => points[Math.min(Math.max(index, 0), points.length - 1)]

  const curves = points.slice(1).map((next, index) => {
    const point = points[index]
    const previous = at(index - 1)
    const afterNext = at(index + 2)
    const values = [
      point[0] + (next[0] - previous[0]) / 6,
      point[1] + (next[1] - previous[1]) / 6,
      next[0] - (afterNext[0] - point[0]) / 6,
      next[1] - (afterNext[1] - point[1]) / 6,
      next[0],
      next[1],
    ]
    return `C${values.map((value) => value.toFixed(1)).join(' ')}`
  })

  return `M${points[0].join(' ')} ${curves.join(' ')}`
}
