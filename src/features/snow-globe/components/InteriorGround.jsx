import { useMemo } from 'react'
import * as THREE from 'three'

const PROFILE = [
  [0, -1],
  [0.13, -0.99],
  [0.27, -0.96],
  [0.358, -0.93],
  [0.465, -0.88],
  [0.59, -0.8],
  [0.684, -0.72],
  [0.758, -0.64],
  [0.825, -0.55],
  [0, -0.55],
]

export default function InteriorGround() {
  const geometry = useMemo(() => {
    const points = PROFILE.map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(points, 72)
  }, [])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color="#eef5ff"
        roughness={0.95}
        metalness={0}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
