import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { CAMERA, CONTENT } from './sceneConfig'

const HALF_FOV_RAD = (CAMERA.fov * Math.PI) / 360

export default function GlobeCamera() {
  const camera = useThree((state) => state.camera)
  const width = useThree((state) => state.size.width)
  const height = useThree((state) => state.size.height)

  useEffect(() => {
    const aspect = width / height
    const tanHalfFov = Math.tan(HALF_FOV_RAD)

    const halfUp = (CONTENT.maxY - CAMERA.targetY) * CAMERA.margin
    const halfDown = (CAMERA.targetY - CONTENT.minY) * CAMERA.margin
    const halfHeight = Math.max(halfUp, halfDown)
    const halfWidth = (CONTENT.width / 2) * CAMERA.margin

    const distanceByHeight = halfHeight / tanHalfFov
    const distanceByWidth = halfWidth / (tanHalfFov * aspect)
    const distance = Math.max(distanceByHeight, distanceByWidth)

    camera.position.set(0, CAMERA.targetY + CAMERA.lift, distance)
    camera.lookAt(0, CAMERA.targetY, 0)
    camera.updateProjectionMatrix()
  }, [camera, width, height])

  return null
}
