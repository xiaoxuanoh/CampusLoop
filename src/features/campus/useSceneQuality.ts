import { useEffect, useState } from 'react'
import type { SceneQuality } from './sceneQuality'

const mobileSceneQuery = '(max-width: 48rem), (pointer: coarse)'

export function useSceneQuality(): SceneQuality {
  const [quality, setQuality] = useState<SceneQuality>(() =>
    window.matchMedia(mobileSceneQuery).matches ? 'low' : 'balanced',
  )

  useEffect(() => {
    const media = window.matchMedia(mobileSceneQuery)
    const handleChange = () => setQuality(media.matches ? 'low' : 'balanced')
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  return quality
}
