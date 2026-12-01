export function distanceToLine([x, y], points) {
  let nearest = Infinity

  for (let i = 1; i < points.length; i += 1) {
    const [startX, startY] = points[i - 1]
    const dx = points[i][0] - startX
    const dy = points[i][1] - startY
    const along = ((x - startX) * dx + (y - startY) * dy) / (dx * dx + dy * dy)
    const t = Math.min(Math.max(along, 0), 1)
    nearest = Math.min(nearest, Math.hypot(x - startX - t * dx, y - startY - t * dy))
  }

  return nearest
}
