import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import {
  campusListLocations,
  xecCampusLocations,
  xecDormitories,
} from '../../data/xec/campusLocations'
import { xecCampusActivities } from '../../data/xec/activities'
import { xecPickupPointCandidates } from '../../data/xec/coordination'
import { useMessaging } from '../messaging/messagingStore'
import { CampusOverview } from './CampusOverview'
import { getLightingPhase, lightingPresets } from './lighting'
import type { LightingTimeMode } from './lighting'
import { LocationPanel } from './LocationPanel'
import { PickupPointPanel } from './PickupPointPanel'
import { SceneBoundary } from './SceneBoundary'
import { useReducedMotion } from './useReducedMotion'
import { useSceneQuality } from './useSceneQuality'

const CampusScene = lazy(() => import('./scene/CampusScene'))
const selectableLocations = [...xecCampusLocations, ...xecDormitories]

type MapMode = 'scene' | 'list'

function queryParameters() {
  return new URLSearchParams(window.location.hash.split('?')[1] ?? '')
}

function readRequestedLocation() {
  const locationId = queryParameters().get('location')
  return selectableLocations.some((location) => location.id === locationId) ? locationId : null
}

function readRequestedPickup() {
  const pointId = queryParameters().get('pickup')
  return xecPickupPointCandidates.some((point) => point.id === pointId) ? pointId : null
}

export function CampusPage() {
  const [mode, setMode] = useState<MapMode>('scene')
  const [pickupMode, setPickupMode] = useState(
    () => queryParameters().get('mode') === 'pickup' || readRequestedPickup() !== null,
  )
  const [resetKey, setResetKey] = useState(0)
  const [sceneError, setSceneError] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(readRequestedLocation)
  const [selectedPickupId, setSelectedPickupId] = useState<string | null>(readRequestedPickup)
  const [navigationLocationId, setNavigationLocationId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [kind, setKind] = useState('all')
  const [timeMode, setTimeMode] = useState<LightingTimeMode>('local')
  const [localPhase, setLocalPhase] = useState(() => getLightingPhase(new Date()))
  const reducedMotion = useReducedMotion()
  const sceneQuality = useSceneQuality()
  const lighting = lightingPresets[timeMode === 'local' ? localPhase : timeMode]
  const { conversations, activeConversationId, setPickupPoint } = useMessaging()
  const activeConversation = conversations.find((item) => item.id === activeConversationId)
  const selectedLocation = selectableLocations.find((location) => location.id === selectedId)
  const selectedPickup = xecPickupPointCandidates.find((point) => point.id === selectedPickupId)
  const transactionStatus = activeConversation?.transaction?.status
  const canUsePickup = Boolean(
    transactionStatus && ['sellerConfirmed', 'coordination', 'readyToMeet'].includes(transactionStatus),
  )

  useEffect(() => {
    const syncLocation = () => {
      if (window.location.hash.split('?')[0] !== '#campus') return
      const pickupId = readRequestedPickup()
      setSelectedId(readRequestedLocation())
      setSelectedPickupId(pickupId)
      setPickupMode(queryParameters().get('mode') === 'pickup' || pickupId !== null)
      setNavigationLocationId(null)
    }
    window.addEventListener('hashchange', syncLocation)
    return () => window.removeEventListener('hashchange', syncLocation)
  }, [])

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : ''
    return () => { document.body.style.cursor = '' }
  }, [hoveredId])

  useEffect(() => {
    if (mode !== 'scene') return

    const updateLocalPhase = () => setLocalPhase(getLightingPhase(new Date()))
    const timer = window.setInterval(updateLocalPhase, 60_000)
    document.addEventListener('visibilitychange', updateLocalPhase)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', updateLocalPhase)
    }
  }, [mode])

  const selectLocation = (locationId: string) => {
    setSelectedId(locationId)
    setSelectedPickupId(null)
    setPickupMode(false)
    setNavigationLocationId(null)
    window.history.replaceState(null, '', `#campus?location=${locationId}`)
  }

  const selectPickup = (pointId: string) => {
    setSelectedPickupId(pointId)
    setSelectedId(null)
    setNavigationLocationId(null)
    setPickupMode(true)
    window.history.replaceState(null, '', `#campus?pickup=${pointId}`)
  }

  const togglePickupMode = () => {
    const next = !pickupMode
    setPickupMode(next)
    setSelectedId(null)
    setSelectedPickupId(null)
    setNavigationLocationId(null)
    window.history.replaceState(null, '', next ? '#campus?mode=pickup' : '#campus')
  }

  const closeDetails = useCallback(() => {
    setSelectedId(null)
    setNavigationLocationId(null)
    window.history.replaceState(null, '', '#campus')
    requestAnimationFrame(() => document.getElementById('campus-search')?.focus())
  }, [])

  const closePickupDetails = useCallback(() => {
    setSelectedPickupId(null)
    window.history.replaceState(null, '', '#campus?mode=pickup')
    requestAnimationFrame(() => document.getElementById('campus-search')?.focus())
  }, [])

  const useSelectedPickup = () => {
    if (!selectedPickup || !activeConversation || !canUsePickup) return
    setPickupPoint(activeConversation.id, selectedPickup.id, selectedPickup.name)
    window.location.hash = 'messages'
  }

  const query = search.trim().toLowerCase()
  const results = campusListLocations.filter((location) => {
    const pickupText = xecPickupPointCandidates
      .filter((point) => point.buildingId === location.id)
      .map((point) => point.name)
      .join(' ')
    const activityText = xecCampusActivities
      .filter((activity) => activity.buildingId === location.id)
      .map((activity) => activity.title)
      .join(' ')
    const units = 'units' in location ? location.units ?? '' : ''
    const matchesQuery = `${location.name} ${units} ${pickupText} ${activityText}`.toLowerCase().includes(query)
    return matchesQuery && (kind === 'all' || location.kind === kind)
  })
  const pickupResults = xecPickupPointCandidates.filter((point) => {
    const building = selectableLocations.find((location) => location.id === point.buildingId)
    const matchesQuery = `${point.name} ${point.publicLandmark}`.toLowerCase().includes(query)
    return matchesQuery && (kind === 'all' || building?.kind === kind)
  })

  return (
    <div className="campus-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">XEC campus · Stylised from the official layout</p>
          <h1>Explore campus</h1>
          <p>
            Choose a building on the 3D map or browse the location list. Official dorm names, some building details, and exact pickup landmarks require confirmation.
          </p>
        </div>
        <a className="back-button" href="#activities">Browse activities</a>
      </header>

      <section className="campus-controls" aria-label="Campus view controls">
        <div className="campus-view-switch" role="group" aria-label="Campus view">
          <button type="button" aria-pressed={mode === 'scene'} onClick={() => {
            setLocalPhase(getLightingPhase(new Date()))
            setMode('scene')
          }}>3D scene</button>
          <button type="button" aria-pressed={mode === 'list'} onClick={() => {
            setHoveredId(null)
            setMode('list')
          }}>Location list</button>
        </div>
        <button className="secondary-action" type="button" aria-pressed={pickupMode} onClick={togglePickupMode}>
          {pickupMode ? 'Exit pickup/drop-off mode' : 'View pickup/drop-off locations'}
        </button>
        {mode === 'scene' && (
          <button className="secondary-action" type="button" onClick={() => setResetKey((value) => value + 1)}>Reset view</button>
        )}
      </section>

      {mode === 'scene' && (
        <section className="campus-lighting-controls" aria-label="Campus lighting preview">
          <div>
            <label htmlFor="campus-lighting">Time preview</label>
            <select
              id="campus-lighting"
              value={timeMode}
              onChange={(event) => setTimeMode(event.target.value as LightingTimeMode)}
            >
              <option value="local">Use local time</option>
              <option value="dawn">Dawn preview</option>
              <option value="day">Daytime preview</option>
              <option value="sunset">Golden-hour preview</option>
              <option value="night">Night preview</option>
            </select>
          </div>
          <button
            className="secondary-action"
            type="button"
            disabled={timeMode === 'local'}
            onClick={() => setTimeMode('local')}
          >
            Use local time
          </button>
          <p className="campus-lighting-status" role="status">
            <strong>{timeMode === 'local' ? 'Using local time' : 'Manual preview active'}:</strong>{' '}
            {lighting.label} · {lighting.range}
            <span>Illustrative scene lighting, not live campus conditions.</span>
          </p>
        </section>
      )}

      <section className="campus-search-controls" aria-label="Location search and filters">
        <div>
          <label htmlFor="campus-search">{pickupMode ? 'Search pickup candidates' : 'Search locations, activities, or pickup candidates'}</label>
          <input
            id="campus-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={pickupMode ? 'Try main entrance or Building 1' : 'Try Building A or Library'}
          />
        </div>
        <div>
          <label htmlFor="campus-kind">Location type</label>
          <select id="campus-kind" value={kind} onChange={(event) => setKind(event.target.value)}>
            <option value="all">All types</option>
            <option value="academic">Academic buildings</option>
            <option value="shared">Shared buildings</option>
            <option value="residential">Dormitories</option>
            <option value="sports">Sports facilities</option>
            <option value="landscape">Landscape and paths</option>
          </select>
        </div>
      </section>

      <div className={mode === 'list' ? 'campus-layout campus-layout--list' : 'campus-layout'}>
        {mode === 'scene' && (
          <section
            className={`campus-visual ${pickupMode ? 'campus-visual--pickup' : ''}`}
            aria-label="Interactive campus preview"
            data-lighting-phase={lighting.phase}
            data-scene-quality={sceneQuality}
          >
            <SceneBoundary onError={() => {
              setSceneError(true)
              setMode('list')
            }}>
              <Suspense fallback={<p className="scene-loading" role="status">Loading stylised 3D campus scene…</p>}>
                <CampusScene
                  resetKey={resetKey}
                  reducedMotion={reducedMotion}
                  quality={sceneQuality}
                  lighting={lighting}
                  pickupMode={pickupMode}
                  hoveredId={hoveredId}
                  selectedId={selectedId}
                  selectedPickupId={selectedPickupId}
                  navigationLocationId={navigationLocationId}
                  onHover={setHoveredId}
                  onSelect={selectLocation}
                  onPickupSelect={selectPickup}
                />
              </Suspense>
            </SceneBoundary>
            <div className="building-label-layer" aria-hidden="true">
              {selectableLocations.map((location) => (
                <span
                  key={location.id}
                  data-location-id={location.id}
                  className={`building-label ${selectedId === location.id ? 'building-label--selected' : ''}`}
                >
                  {location.shortLabel}
                </span>
              ))}
              {pickupMode && xecPickupPointCandidates.map((point) => {
                const building = selectableLocations.find((location) => location.id === point.buildingId)
                return (
                  <span
                    key={point.id}
                    data-pickup-id={point.id}
                    className={`pickup-label ${selectedPickupId === point.id ? 'pickup-label--selected' : ''}`}
                  >
                    {building?.shortLabel}
                  </span>
                )
              })}
            </div>
            <p className="campus-scene-caption">
              {pickupMode
                ? 'Illustrative public pickup candidates · Exact landmarks and approval require confirmation'
                : 'Drag to orbit · Right-drag to pan · Scroll or pinch to zoom · Select a building for details'}
              {sceneQuality === 'low' ? ' Low-power mobile view; text lists retain all choices.' : ''}
            </p>
          </section>
        )}

        {selectedPickup ? (
          <PickupPointPanel
            point={selectedPickup}
            buildingName={selectableLocations.find((location) => location.id === selectedPickup.buildingId)?.name ?? selectedPickup.buildingId}
            transactionStatus={transactionStatus}
            canUseInTransaction={canUsePickup}
            onUse={useSelectedPickup}
            onClose={closePickupDetails}
          />
        ) : selectedLocation ? (
          <LocationPanel
            location={selectedLocation}
            navigating={navigationLocationId === selectedLocation.id}
            onToggleNavigate={() => setNavigationLocationId((current) => current === selectedLocation.id ? null : selectedLocation.id)}
            onClose={closeDetails}
          />
        ) : (
          <section className="campus-location-list" aria-labelledby="campus-locations-title">
            <h2 id="campus-locations-title">{pickupMode ? 'Public pickup candidates' : 'Campus locations'}</h2>
            <p className="card-note" role="status">
              {pickupMode
                ? `${pickupResults.length} candidate${pickupResults.length === 1 ? '' : 's'} · Illustrative, not approved landmarks`
                : `${results.length} locations · Approximate layout based on XJTLU maps and satellite imagery`}
            </p>
            {pickupMode ? (
              pickupResults.length > 0 ? (
                <ul>
                  {pickupResults.map((point) => (
                    <li key={point.id}>
                      <button type="button" onClick={() => selectPickup(point.id)}>{point.name}</button>
                      <small>candidate</small>
                    </li>
                  ))}
                </ul>
              ) : <PickupNoResults onReset={() => { setSearch(''); setKind('all') }} />
            ) : results.length > 0 ? (
              <ul>
                {results.map((location) => {
                  const selectable = selectableLocations.some((item) => item.id === location.id)
                  return (
                    <li key={location.id}>
                      {selectable ? (
                        <button type="button" onClick={() => selectLocation(location.id)}>{location.name}</button>
                      ) : (
                        <span>{location.name}</span>
                      )}
                      <small>{location.kind}</small>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <PickupNoResults onReset={() => { setSearch(''); setKind('all') }} />
            )}
          </section>
        )}

        {mode === 'list' && (
          <div className="campus-list-overview">
            <CampusOverview selectedId={selectedPickup?.buildingId ?? selectedId} />
          </div>
        )}
      </div>

      {sceneError && (
        <p className="scene-error" role="alert">The 3D scene is unavailable. Search, details, and the location list remain available.</p>
      )}
    </div>
  )
}

function PickupNoResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="campus-no-results">
      <p>No locations match these filters.</p>
      <button className="text-button" type="button" onClick={onReset}>Reset filters</button>
    </div>
  )
}
