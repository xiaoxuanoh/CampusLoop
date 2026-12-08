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

    const projectLabels = (
      items: Array<CampusLocation | PickupPoint>,
      attribute: string,
      selected: string | null,
    ) => {
      const occupied: [number, number][] = []
      const project = (item: CampusLocation | PickupPoint, index: number) => {
        const element = getElement(attribute, item.id)
        if (!element) return

        const [x, y, z] = item.position
        const labelHeight = 'size' in item ? item.size[1] / 2 + 0.7 : 1.3
        point.set(x, y + labelHeight, z).project(camera)
        const screenX = (point.x * 0.5 + 0.5) * size.width
        const screenY = (-point.y * 0.5 + 0.5) * size.height
        const overlaps = compact && occupied.some(([left, top]) =>
          Math.abs(screenX - left) < 36 && Math.abs(screenY - top) < 29)
        const hidden = point.z > 1 || (compact && item.id !== selected && (index % 2 === 1 || overlaps))
        if (compact && !hidden) occupied.push([screenX, screenY])

        element.style.transform = `translate(${screenX}px, ${screenY}px) translate(-50%, -50%)`
        element.style.visibility = hidden ? 'hidden' : 'visible'
      }

      const selectedItem = compact ? items.find((item) => item.id === selected) : undefined
      if (selectedItem) project(selectedItem, 0)
      items.forEach((item, index) => {
        if (item !== selectedItem) project(item, index)
      })
    }

    projectLabels(locations, 'data-location-id', selectedId)
    projectLabels(pickupPoints, 'data-pickup-id', selectedPickupId)
  })

  return null
}
