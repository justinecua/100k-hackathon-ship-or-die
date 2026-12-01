export const isInBounds = ([x, y], { left, right, top, bottom }, margin) =>
  x >= left - margin && x <= right + margin && y >= top - margin && y <= bottom + margin
