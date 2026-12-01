import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PLACES } from '../constants/places'
import { WORLD } from '../constants/terrain'
import { MAX_ZOOM, MIN_ZOOM, START_ZOOM } from '../constants/zoom'
import { blendViews } from '../utils/blendViews'
import { clampView } from '../utils/clampView'
import { describeGesture } from '../utils/describeGesture'
import { findPlace } from '../utils/findPlace'
import { getScale } from '../utils/getScale'
import { panView } from '../utils/panView'
import { zoomView } from '../utils/zoomView'

const BUTTON_ZOOM = 1.6
const START = PLACES[0] ?? { x: WORLD.width / 2, y: WORLD.height / 2 }
const KEY_PAN = 80
const TAP_DISTANCE = 6
const FLIGHT_TIME = 600
const ARROWS = {
  ArrowLeft: [KEY_PAN, 0],
  ArrowRight: [-KEY_PAN, 0],
  ArrowUp: [0, KEY_PAN],
  ArrowDown: [0, -KEY_PAN],
}

export function useMapView(onOpenGift) {
  const surfaceRef = useRef(null)
  const pointers = useRef(new Map())
  const tap = useRef(null)
  const flight = useRef(0)
  const opener = useRef(null)
  const [size, setSize] = useState(null)
  const [dragging, setDragging] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)
  const [savedView, setView] = useState({
    x: START.x,
    y: START.y,
    zoom: START_ZOOM,
  })

  useLayoutEffect(() => {
    const surface = surfaceRef.current
    const measure = () => {
      const { width, height } = surface.getBoundingClientRect()
      if (width && height) setSize({ width, height })
    }
    const observer = new ResizeObserver(measure)

    measure()
    observer.observe(surface)
    return () => observer.disconnect()
  }, [])

  const closePlace = useCallback(() => {
    setSelectedId(null)
    opener.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => () => cancelAnimationFrame(flight.current), [])

  useEffect(() => {
    if (!selectedId) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) closePlace()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [selectedId, closePlace])

  useEffect(() => {
    if (!size) return undefined
    const surface = surfaceRef.current

    const handleWheel = (event) => {
      event.preventDefault()
      cancelAnimationFrame(flight.current)
      const bounds = surface.getBoundingClientRect()
      const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      const pixels = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY
      const speed = event.ctrlKey ? 0.01 : 0.0015
      const factor = Math.exp(-pixels * speed)
      setView((view) => zoomView(view, size, factor, point))
    }

    surface.addEventListener('wheel', handleWheel, { passive: false })
    return () => surface.removeEventListener('wheel', handleWheel)
  }, [size])

  const getPoint = (event) => {
    const bounds = surfaceRef.current.getBoundingClientRect()
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
  }

  const handlePointerDown = (event) => {
    if (event.button !== 0 || pointers.current.size >= 2) return
    cancelAnimationFrame(flight.current)
    const placeId = event.target.closest('[data-place-id]')?.dataset.placeId ?? null
    const isGift = Boolean(event.target.closest('[data-gift]'))
    tap.current = pointers.current.size === 0 ? { ...getPoint(event), placeId, isGift } : null
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, getPoint(event))
    setDragging(true)
  }

  const handlePointerMove = (event) => {
    if (!size || !pointers.current.has(event.pointerId)) return
    const before = describeGesture(pointers.current)
    pointers.current.set(event.pointerId, getPoint(event))
    const after = describeGesture(pointers.current)
    const start = tap.current
    if (start && Math.hypot(after.x - start.x, after.y - start.y) > TAP_DISTANCE) {
      tap.current = null
    }

    const factor = before.distance && after.distance ? after.distance / before.distance : 1

    setView((view) => {
      const moved = panView(view, size, after.x - before.x, after.y - before.y)
      return zoomView(moved, size, factor, after)
    })
  }

  const handlePointerEnd = (event) => {
    pointers.current.delete(event.pointerId)
    setDragging(pointers.current.size > 0)
  }

  const handlePointerCancel = (event) => {
    tap.current = null
    handlePointerEnd(event)
  }

  const handleClick = () => {
    const pressed = tap.current
    tap.current = null
    if (!pressed) return

    if (pressed.isGift) onOpenGift()
    else if (pressed.placeId) openPlace(pressed.placeId, surfaceRef.current)
    else setSelectedId(null)
  }

  const zoomBy = (factor) => {
    if (!size) return
    cancelAnimationFrame(flight.current)
    const center = { x: size.width / 2, y: size.height / 2 }
    setView((view) => zoomView(view, size, factor, center))
  }

  const zoomIn = () => zoomBy(BUTTON_ZOOM)
  const zoomOut = () => zoomBy(1 / BUTTON_ZOOM)

  const handleKeyDown = (event) => {
    if (!size || event.ctrlKey || event.metaKey || event.altKey) return
    const arrow = ARROWS[event.key]

    if (arrow) {
      cancelAnimationFrame(flight.current)
      setView((view) => panView(view, size, ...arrow))
    } else if (event.key === '+' || event.key === '=') zoomIn()
    else if (event.key === '-') zoomOut()
    else return

    event.preventDefault()
  }

  const view = size ? clampView(savedView, size) : savedView

  const flyTo = (id) => {
    const place = findPlace(id)
    if (!size || !place) return
    cancelAnimationFrame(flight.current)

    const target = clampView(
      { x: place.x, y: place.y, zoom: Math.max(view.zoom, START_ZOOM) },
      size,
    )

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setView(target)
      return
    }

    let startTime
    const step = (time) => {
      startTime ??= time
      const elapsed = Math.min((time - startTime) / FLIGHT_TIME, 1)
      const progress = 1 - (1 - elapsed) ** 3

      setView(elapsed < 1 ? blendViews(view, target, progress) : target)
      if (elapsed < 1) flight.current = requestAnimationFrame(step)
    }

    flight.current = requestAnimationFrame(step)
  }

  const openPlace = (id, source = document.activeElement) => {
    opener.current = source
    setSelectedId(id)
    flyTo(id)
  }

  const focusPlace = (id) => {
    setFocusedId(id)
    flyTo(id)
  }

  const blurPlace = () => setFocusedId(null)

  const scale = size ? getScale(view.zoom, size) : 1
  const transform = size
    ? `translate(${size.width / 2 - view.x * scale} ${size.height / 2 - view.y * scale}) scale(${scale})`
    : undefined

  return {
    surfaceRef,
    ready: Boolean(size),
    dragging,
    transform,
    scale,
    selectedId,
    focusedId,
    openPlace,
    closePlace,
    focusPlace,
    blurPlace,
    zoomIn,
    zoomOut,
    canZoomIn: view.zoom < MAX_ZOOM - 0.001,
    canZoomOut: view.zoom > MIN_ZOOM + 0.001,
    surfaceHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerCancel,
      onLostPointerCapture: handlePointerEnd,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
    },
  }
}
