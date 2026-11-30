import { MapControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MathUtils, TOUCH } from 'three'
import type { MapControls as MapControlsImpl } from 'three-stdlib'
import type { SceneQuality } from '../sceneQuality'

const defaultPosition: [number, number, number] = [14, 26, 23]
const defaultTarget: [number, number, number] = [-4, 0, 1.5]

type CameraRigProps = {
  resetKey: number
  reducedMotion: boolean
  quality: SceneQuality
}

export function CameraRig({ resetKey, reducedMotion, quality }: CameraRigProps) {
  const controls = useRef<MapControlsImpl>(null)
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    camera.position.set(...defaultPosition)
    if (controls.current) {
      controls.current.target.set(...defaultTarget)
      controls.current.update()
    }
  }, [camera, resetKey])

  useFrame(() => {
    if (!controls.current) return
    controls.current.target.x = MathUtils.clamp(controls.current.target.x, -18, 6)
    controls.current.target.y = 0
    controls.current.target.z = MathUtils.clamp(controls.current.target.z, -9, 9)
    controls.current.update()
  })

  return (
    <MapControls
      ref={controls}
      makeDefault
      enableDamping={!reducedMotion && quality === 'balanced'}
      dampingFactor={0.08}
      minDistance={20}
      maxDistance={64}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.45}
      minAzimuthAngle={-Math.PI / 3}
      maxAzimuthAngle={Math.PI / 3}
      panSpeed={0.7}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      touches={{ ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_PAN }}
    />
  )
}
