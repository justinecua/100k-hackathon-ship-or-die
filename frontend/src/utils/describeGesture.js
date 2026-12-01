export function describeGesture(pointers) {
  const [first, second] = [...pointers.values()]
  if (!second) return { x: first.x, y: first.y, distance: 0 }

  return {
    x: (first.x + second.x) / 2,
    y: (first.y + second.y) / 2,
    distance: Math.hypot(second.x - first.x, second.y - first.y),
  }
}
