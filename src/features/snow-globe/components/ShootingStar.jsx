import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneBus } from '../state/sceneBus'

const TRAIL_COUNT = 14

function createTrailData() {
  return Array.from({ length: TRAIL_COUNT }, (_, index) => ({
    scale: 0.034 * (1 - index / TRAIL_COUNT),
    opacity: 0.75 * (1 - index / TRAIL_COUNT),
  }))
}

export default function ShootingStar({ radius = 1.25, speed = 0.7, reducedMotion = false }) {
  const headRef = useRef(null)
  const glowRef = useRef(null)
  const lightRef = useRef(null)
  const trailRef = useRef([])
  const angleRef = useRef(0)
  const positionsRef = useRef(null)

  if (positionsRef.current === null) {
    positionsRef.current = Array.from({ length: TRAIL_COUNT }, () => new THREE.Vector3(radius, 0, 0))
  }

  const trailData = useMemo(() => createTrailData(), [])

  useFrame((_, delta) => {
    const angle = reducedMotion ? 0.8 : angleRef.current + delta * speed
    if (!reducedMotion) angleRef.current = angle

    const x = Math.cos(angle) * radius
    const y = Math.sin(angle * 1.1) * 0.28
    const z = Math.sin(angle) * radius

    if (headRef.current) {
      headRef.current.position.set(x, y, z)
      headRef.current.material.emissiveIntensity = sceneBus.lightsOn ? 2.6 : 0.4
    }
    if (glowRef.current) {
      glowRef.current.position.set(x, y, z)
      glowRef.current.material.opacity = sceneBus.lightsOn ? 0.18 : 0.05
    }
    if (lightRef.current) {
      lightRef.current.position.set(x, y, z)
      const target = sceneBus.lightsOn ? 0.6 : 0.08
      const damp = 1 - Math.exp(-5 * delta)
      lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, target, damp)
    }

    const positions = positionsRef.current
    for (let i = positions.length - 1; i > 0; i -= 1) {
      positions[i].copy(positions[i - 1])
    }
    positions[0].set(x, y, z)

    for (let i = 0; i < trailRef.current.length; i += 1) {
      const mesh = trailRef.current[i]
      const point = positions[Math.min(i + 1, positions.length - 1)]
      if (mesh && point) {
        mesh.position.copy(point)
        const base = trailData[i].opacity
        mesh.material.opacity = base * (sceneBus.lightsOn ? 1 : 0.25)
      }
    }
  })

  return (
    <group>
      <mesh ref={headRef}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#fff6c9" emissive="#ffd86a" emissiveIntensity={2.6} roughness={0.2} metalness={0.1} />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshBasicMaterial color="#ffd86a" transparent opacity={0.18} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {trailData.map((item, index) => (
        <mesh
          key={index}
          ref={(element) => {
            trailRef.current[index] = element
          }}
        >
          <sphereGeometry args={[item.scale, 10, 10]} />
          <meshBasicMaterial color="#ffd86a" transparent opacity={item.opacity} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
      <pointLight ref={lightRef} intensity={0.6} distance={1.8} color="#ffd86a" />
    </group>
  )
}
