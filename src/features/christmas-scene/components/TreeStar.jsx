import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneBus } from '../../snow-globe/state/sceneBus'

function createStarGeometry() {
  const shape = new THREE.Shape()
  const points = 5
  const outer = 0.15
  const inner = 0.065

  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  })
  geometry.center()
  return geometry
}

const starGeometry = createStarGeometry()
const starMaterial = new THREE.MeshStandardMaterial({
  color: '#f7cd7e',
  metalness: 0.95,
  roughness: 0.25,
  emissive: new THREE.Color('#ffd9a0'),
  emissiveIntensity: 0.7,
})

export default function TreeStar({ position = [0, 0, 0] }) {
  const meshRef = useRef(null)

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const pulse = 0.75 + Math.sin(time * 1.8) * 0.25
    const target = (sceneBus.lightsOn ? pulse * 2 : 0.15) * sceneBus.entrance
    const damp = 1 - Math.exp(-5 * delta)
    starMaterial.emissiveIntensity = THREE.MathUtils.lerp(starMaterial.emissiveIntensity, target, damp)
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.5
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={[-0.08, 0, 0.06]}
      geometry={starGeometry}
      material={starMaterial}
      castShadow
    />
  )
}
