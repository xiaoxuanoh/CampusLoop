import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MathUtils, MOUSE, PerspectiveCamera, TOUCH } from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { SceneQuality } from '../sceneQuality'

// The north-up reset frames both the diagonal dorm parcel and the teaching ring.
const defaultTarget: [number, number, number] = [-12, 0, 1]
const defaultPosition: [number, number, number] = [-12, 55, 37]

type CameraRigProps = {
  resetKey: number
  reducedMotion: boolean
  quality: SceneQuality
}

export function CameraRig({ resetKey, reducedMotion, quality }: CameraRigProps) {
  const controls = useRef<OrbitControlsImpl>(null)
  const camera = useThree((state) => state.camera)
  const { width, height } = useThree((state) => state.size)

  useEffect(() => {
    const orbit = controls.current
    if (!orbit) return

    // Drain pending orbit and pan inertia before restoring the saved framing.
    const damping = orbit.enableDamping
    orbit.enableDamping = false
    orbit.update()
    camera.position.set(...defaultPosition)
    orbit.target.set(...defaultTarget)
    orbit.update()
    orbit.enableDamping = damping
  }, [camera, resetKey])

  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera) || width <= 0 || height <= 0) return

    // Keep enough horizontal space for the wider layout on tall canvases.
    const horizontalHalfFov = MathUtils.degToRad(29)
    const verticalHalfFovTangent = Math.max(
      Math.tan(MathUtils.degToRad(43 / 2)),
      Math.tan(horizontalHalfFov) * height / width,
    )
    camera.setFocalLength(camera.getFilmHeight() / (2 * verticalHalfFovTangent))
  }, [camera, width, height])

  useFrame(() => {
    if (!controls.current) return
    controls.current.target.x = MathUtils.clamp(controls.current.target.x, -42, 22)
    controls.current.target.y = 0
    controls.current.target.z = MathUtils.clamp(controls.current.target.z, -19, 23)
    controls.current.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping={!reducedMotion && quality === 'balanced'}
      dampingFactor={0.08}
      minDistance={18}
      maxDistance={115}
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
