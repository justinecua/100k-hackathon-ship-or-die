import { chunkPoints } from './chunkPoints'
import { joinPaths } from './joinPaths'

export const joinChunks = (points, draw) =>
  chunkPoints(points).map((chunk) => joinPaths(chunk, draw))
