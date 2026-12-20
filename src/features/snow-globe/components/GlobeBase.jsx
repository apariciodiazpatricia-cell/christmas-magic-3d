import { useMemo } from 'react'
import * as THREE from 'three'

const PROFILE = [
  [0, -1.46],
  [0.88, -1.46],
  [0.99, -1.43],
  [1.05, -1.36],
  [1.05, -1.22],
  [1.0, -1.12],
  [0.97, -1.04],
  [0.9, -0.97],
  [0.78, -0.91],
  [0.65, -0.87],
  [0.55, -0.86],
  [0.52, -0.86],
  [0.4, -0.92],
  [0.25, -0.97],
  [0.11, -0.995],
  [0.005, -1.0],
]

function createStarShape(outer, inner) {
  const shape = new THREE.Shape()
  const spikes = 4
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
}

export default function GlobeBase() {
  const profilePoints = useMemo(() => PROFILE.map(([x, y]) => new THREE.Vector2(x, y)), [])
  const latheGeometry = useMemo(() => new THREE.LatheGeometry(profilePoints, 96), [profilePoints])
  const starGeometry = useMemo(() => {
    const geometry = new THREE.ExtrudeGeometry(createStarShape(0.13, 0.055), {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    })
    geometry.center()
    return geometry
  }, [])

  return (
    <group>
      <mesh geometry={latheGeometry} castShadow>
        <meshStandardMaterial
          color="#a97c2e"
          metalness={0.92}
          roughness={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, -1.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.045, 0.028, 12, 96]} />
        <meshStandardMaterial color="#f0c265" metalness={1} roughness={0.18} />
      </mesh>

      <mesh position={[0, -1.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.96, 0.035, 12, 96]} />
        <meshStandardMaterial color="#f0c265" metalness={1} roughness={0.22} />
      </mesh>

      <mesh geometry={starGeometry} position={[0, -1.2, 1.04]} rotation={[0.18, 0, 0]}>
        <meshStandardMaterial
          color="#ffd98a"
          metalness={1}
          roughness={0.16}
          emissive="#f4c25c"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  )
}
