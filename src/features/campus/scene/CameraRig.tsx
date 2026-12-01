import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MathUtils, MOUSE, TOUCH } from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { SceneQuality } from '../sceneQuality'

// Default framing matches the satellite orientation: living quarters on the
// left (west), teaching ring on the right (east), north edge at the top.
// Portrait screens start higher and further back so the whole campus fits.
const defaultPosition: [number, number, number] = [-3, 32, 34]
const portraitPosition: [number, number, number] = [-3, 52, 47]
const defaultTarget: [number, number, number] = [-3, 0, -1]

type CameraRigProps = {
  resetKey: number
  reducedMotion: boolean
  quality: SceneQuality
}

export function CameraRig({ resetKey, reducedMotion, quality }: CameraRigProps) {
  const controls = useRef<OrbitControlsImpl>(null)
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    const portrait = window.innerWidth < window.innerHeight
    camera.position.set(...(portrait ? portraitPosition : defaultPosition))
    if (controls.current) {
      controls.current.target.set(...defaultTarget)
      controls.current.update()
    }
  }, [camera, resetKey])

  useFrame(() => {
    if (!controls.current) return
    controls.current.target.x = MathUtils.clamp(controls.current.target.x, -26, 12)
    controls.current.target.y = 0
    controls.current.target.z = MathUtils.clamp(controls.current.target.z, -15, 14)
    controls.current.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping={!reducedMotion && quality === 'balanced'}
      dampingFactor={0.08}
      minDistance={18}
      maxDistance={100}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.45}
      panSpeed={0.7}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      mouseButtons={{ LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.PAN }}
      touches={{ ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_PAN }}
    />
  )
}
