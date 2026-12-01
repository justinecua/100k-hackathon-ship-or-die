import { SMALLEST_PLACE_SCALE } from '../constants/zoom'
import { useMapView } from '../hooks/useMapView'
import { findPlace } from '../utils/findPlace'
import { getGiftPlace } from '../utils/getGiftPlace'
import { getGiftScale } from '../utils/getGiftScale'
import { getPlaceScale } from '../utils/getPlaceScale'
import GiftBanner from './GiftBanner'
import MapControls from './MapControls'
import MapGift from './MapGift'
import MapPlaces from './MapPlaces'
import MapTerrain from './MapTerrain'
import PamaskoMenu from './PamaskoMenu'
import PlaceCard from './PlaceCard'
import PlaceLabels from './PlaceLabels'
import PlaceList from './PlaceList'

export default function WorldMap({ gift, signedIn, onOpenGift, onSend, onSent }) {
  const {
    surfaceRef,
    ready,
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
    canZoomIn,
    canZoomOut,
    surfaceHandlers,
  } = useMapView(onOpenGift)
  const selectedPlace = findPlace(selectedId)
  const giftIsHere = Boolean(gift && getGiftPlace(gift).id === selectedId)
  const detailed = scale >= SMALLEST_PLACE_SCALE

  return (
    <div className="relative size-full">
      <div
        ref={surfaceRef}
        role="application"
        tabIndex={0}
        aria-label="Snowy world map. Use the arrow keys to move, and plus or minus to zoom. Click or tap a place or gift to open it. With a keyboard, press Tab to reach the list of places, Enter to open one, and Escape to close it."
        className={`size-full touch-none overflow-hidden select-none focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ink ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        {...surfaceHandlers}
      >
        <svg className="block size-full" aria-hidden="true">
          {ready && (
            <g transform={transform}>
              <MapTerrain detailed={detailed} />
              <MapPlaces
                placeScale={getPlaceScale(scale)}
                showAll={detailed}
                selectedId={selectedId}
                focusedId={focusedId}
              />
              <PlaceLabels scale={scale} />
              {gift && detailed && <MapGift gift={gift} giftScale={getGiftScale(scale)} />}
            </g>
          )}
        </svg>
      </div>

      {selectedPlace ? (
        <PlaceCard
          place={selectedPlace}
          giftIsHere={giftIsHere}
          onOpenGift={onOpenGift}
          onSend={onSend}
          onClose={closePlace}
        />
      ) : (
        <PamaskoMenu signedIn={signedIn} onSend={onSend} onSent={onSent} />
      )}

      {gift && <GiftBanner gift={gift} onShow={openPlace} onOpen={onOpenGift} />}

      <MapControls
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        canZoomIn={canZoomIn}
        canZoomOut={canZoomOut}
      />

      <PlaceList onOpen={openPlace} onFocus={focusPlace} onBlur={blurPlace} />
    </div>
  )
}
