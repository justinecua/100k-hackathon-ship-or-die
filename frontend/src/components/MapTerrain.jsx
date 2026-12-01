import { memo } from 'react'
import { PLACES } from '../constants/places'
import {
  BRIDGES,
  FERRIES,
  FORESTS,
  ISLANDS,
  LAKES,
  MAINLAND,
  MOUNTAINS,
  RIVERS,
  ROADS,
  WORLD,
} from '../constants/terrain'
import { blob } from '../utils/blob'
import { closedPath } from '../utils/closedPath'
import { getBounds } from '../utils/getBounds'
import { isClear } from '../utils/isClear'
import { isOnLand } from '../utils/isOnLand'
import { isOpenSea } from '../utils/isOpenSea'
import { joinChunks } from '../utils/joinChunks'
import { joinPaths } from '../utils/joinPaths'
import { openPath } from '../utils/openPath'
import { roughen } from '../utils/roughen'
import { scatterInCircle } from '../utils/scatterInCircle'
import { spread } from '../utils/spread'
import PathGroup from './PathGroup'

const lands = [
  roughen(roughen(MAINLAND, 55, 12), 20, 13),
  ...ISLANDS.map((points, index) => roughen(roughen(points, 22, index + 30), 9, index + 60)),
]
const landShapes = lands.map((points) => ({ points, bounds: getBounds(points) }))
const lakes = LAKES.map((points, index) => roughen(points, 14, index + 8))

const landPath = joinPaths(lands, closedPath)
const lakePath = joinPaths(lakes, closedPath)
const riverPath = joinPaths(RIVERS, openPath)
const roadPath = joinPaths(ROADS, openPath)
const ferryPath = joinPaths(FERRIES, openPath)

const speckPaths = [3, 4.5, 6].map((width, index) => ({
  width,
  paths: joinChunks(
    spread(WORLD.width, WORLD.height, 130, 24 + index * 7919).filter((point) =>
      isOnLand(point, landShapes, 25),
    ),
    ([x, y]) => `M${x} ${y}h0`,
  ),
}))

const driftPaths = joinChunks(
  spread(WORLD.width, WORLD.height, 310, 41).filter(
    (point) => isOnLand(point, landShapes, 120) && isClear(point, lakes, 90),
  ),
  ([x, y], index) =>
    index % 2 ? `M${x} ${y}q34 -20 72 -4t62 -2` : `M${x} ${y}q42 -26 88 0m-58 20q24 -12 48 0`,
)

const lakeWaves = LAKES.flatMap((lake) => {
  const { left, right, top, bottom } = getBounds(lake)
  const x = (left + right) / 2
  const y = (top + bottom) / 2

  return [[x - 75, y - 30], [x + 10, y + 35]]
})

const wavePaths = joinChunks(
  [
    ...spread(WORLD.width, WORLD.height, 270, 52).filter((point) => isOpenSea(point, landShapes, 100)),
    ...lakeWaves,
  ],
  ([x, y], index) =>
    index % 2 ? `M${x} ${y}q16 -12 32 0t32 0` : `M${x} ${y}q14 -10 28 0t28 0m-34 15q12 -8 24 0`,
)

const floePaths = joinChunks(
  spread(WORLD.width, WORLD.height, 480, 71).filter((point) => isOpenSea(point, landShapes, 110)),
  (point, index) => closedPath(blob(point, 28 + (index % 3) * 10, index + 90)),
)

const trees = FORESTS.flatMap((forest, index) => scatterInCircle(forest, index + 110))
  .filter((point) => isOnLand(point, landShapes, 60) && isClear(point, lakes, 70))
  .sort((a, b) => a[1] - b[1])

const trunkPaths = joinChunks(trees, ([x, y]) => `M${x} ${y}v-14`)
const treePaths = joinChunks(
  trees,
  ([x, y]) => `M${x - 24} ${y - 10}h48l-24 -36zM${x - 18} ${y - 32}h36l-18 -32z`,
)
const treeSnowPaths = joinChunks(trees, ([x, y]) => `M${x - 9} ${y - 48}l9 -16l9 16l-9 -5z`)

const peaks = [...MOUNTAINS].sort((a, b) => a[1] - b[1])

function MapTerrain({ detailed }) {
  return (
    <>
      <defs>
        <clipPath id="land-clip">
          <path d={landPath} />
        </clipPath>
      </defs>

      <rect width={WORLD.width} height={WORLD.height} className="fill-sea" />

      <path
        d={landPath}
        className="fill-none stroke-shallow"
        strokeWidth="90"
        strokeLinejoin="round"
      />
      <path
        d={ferryPath}
        className="fill-none stroke-wave"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="22 26"
      />
      <path d={landPath} className="fill-shore" transform="translate(0 18)" />
      <path d={landPath} className="fill-snow" />

      {detailed && (
        <g className="fill-none stroke-drift" strokeLinecap="round">
          {speckPaths.map(({ width, paths }) => (
            <PathGroup key={width} paths={paths} strokeWidth={width} />
          ))}
        </g>
      )}

      <PathGroup
        paths={driftPaths}
        className="fill-none stroke-drift"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <g clipPath="url(#land-clip)">
        <path d={riverPath} className="fill-none stroke-shore" strokeWidth="76" />
        <path d={lakePath} className="fill-shore stroke-shore" strokeWidth="20" />
      </g>

      <path
        d={riverPath}
        className="fill-none stroke-sea"
        strokeWidth="58"
        strokeLinecap="round"
      />
      <path d={lakePath} className="fill-sea" />

      <path
        d={roadPath}
        className="fill-none stroke-road"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {BRIDGES.map(({ x, y, angle }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <rect x="-60" y="-20" width="120" height="40" rx="4" className="fill-wood" />
          <path
            d="M-44 -14v28M-22 -14v28M0 -14v28M22 -14v28M44 -14v28"
            className="stroke-wall"
            strokeWidth="4"
          />
        </g>
      ))}

      <PathGroup
        paths={wavePaths}
        className="fill-none stroke-wave"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <PathGroup paths={floePaths} className="fill-shore" transform="translate(0 6)" />
      <PathGroup paths={floePaths} className="fill-snow" />

      {peaks.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path d="M-125 55L-12 -125L120 55Z" className="fill-shore" />
          <path d="M-12 -125L120 55H15L-22 -15Z" className="fill-rock" />
          <path d="M-52 -62L-12 -125L34 -62L10 -76L-10 -50L-28 -72Z" className="fill-wave" />
        </g>
      ))}

      <PathGroup paths={trunkPaths} className="fill-none stroke-wood" strokeWidth="7" />
      <PathGroup paths={treePaths} className="fill-pine" />
      <PathGroup paths={treeSnowPaths} className="fill-shallow" />
    </>
  )
}

export default memo(MapTerrain)
