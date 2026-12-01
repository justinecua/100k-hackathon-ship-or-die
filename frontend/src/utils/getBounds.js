export function getBounds(points) {
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)

  return {
    left: Math.min(...xs),
    right: Math.max(...xs),
    top: Math.min(...ys),
    bottom: Math.max(...ys),
  }
}
