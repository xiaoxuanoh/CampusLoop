import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Vector3 } from 'three'
import type { CampusLocation } from '../../../types/campus'
import type { PickupPoint } from '../../../types/messaging'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

type LabelProjectionProps = {
  locations: CampusLocation[]
  pickupPoints: PickupPoint[]
  quality: SceneQuality
  selectedId: string | null
  selectedPickupId: string | null
}

export function LabelProjection({
  locations,
  pickupPoints,
  quality,
  selectedId,
  selectedPickupId,
}: LabelProjectionProps) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const point = useMemo(() => new Vector3(), [])
  const elements = useRef(new Map<string, HTMLSpanElement>())
  const compact = sceneQualityPresets[quality].compactLabels

  useFrame(() => {
    const getElement = (attribute: string, id: string) => {
      const key = `${attribute}-${id}`
      const cached = elements.current.get(key)
      if (cached) return cached
      const element = document.querySelector<HTMLSpanElement>(`[${attribute}="${id}"]`)
      if (element) elements.current.set(key, element)
      return element
    }

    for (const [index, location] of locations.entries()) {
      const element = getElement('data-location-id', location.id)
      if (!element) continue
      const [x, y, z] = location.position
      point.set(x, y + location.size[1] / 2 + 0.7, z).project(camera)
      const screenX = (point.x * 0.5 + 0.5) * size.width
      const screenY = (-point.y * 0.5 + 0.5) * size.height
      const hidden = point.z > 1 || (compact && selectedId !== location.id && index % 2 === 1)
      element.style.transform = `translate(${screenX}px, ${screenY}px) translate(-50%, -50%)`
      element.style.visibility = hidden ? 'hidden' : 'visible'
    }

    for (const [index, pickup] of pickupPoints.entries()) {
      const element = getElement('data-pickup-id', pickup.id)
      if (!element) continue
      const [x, y, z] = pickup.position
      point.set(x, y + 1.3, z).project(camera)
      const screenX = (point.x * 0.5 + 0.5) * size.width
      const screenY = (-point.y * 0.5 + 0.5) * size.height
      const hidden = point.z > 1 || (compact && selectedPickupId !== pickup.id && index % 2 === 1)
      element.style.transform = `translate(${screenX}px, ${screenY}px) translate(-50%, -50%)`
      element.style.visibility = hidden ? 'hidden' : 'visible'
    }
  })

  return null
}
