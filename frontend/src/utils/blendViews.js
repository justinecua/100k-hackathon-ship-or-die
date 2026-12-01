export function blendViews(from, to, progress) {
  const zoom = from.zoom * (to.zoom / from.zoom) ** progress
  const zoomChanges = Math.abs(to.zoom / from.zoom - 1) > 0.01
  const moved = zoomChanges
    ? (1 / zoom - 1 / from.zoom) / (1 / to.zoom - 1 / from.zoom)
    : progress

  return {
    x: from.x + (to.x - from.x) * moved,
    y: from.y + (to.y - from.y) * moved,
    zoom,
  }
}
