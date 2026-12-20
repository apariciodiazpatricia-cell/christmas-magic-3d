import { useMemo } from 'react'
import * as THREE from 'three'
import {
  woodMaterial,
  woodDarkMaterial,
  snowCapMaterial,
  lanternGlassMaterial,
} from '../materials/figurineMaterials'

const POST_POSITIONS = [
  [-0.3, -0.22],
  [0.3, -0.22],
  [-0.3, 0.16],
  [0.3, 0.16],
]

function createGableGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(-0.33, 0)
  shape.lineTo(0.33, 0)
  shape.lineTo(0, 0.29)
  shape.closePath()
  return new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false })
}

export default function Stable({ groundY }) {
  const gableGeometry = useMemo(() => createGableGeometry(), [])

  return (
    <group position={[0, groundY, -0.03]}>
      {POST_POSITIONS.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.28, z]} castShadow>
          <cylinderGeometry args={[0.028, 0.034, 0.56, 10]} />
          <primitive object={woodDarkMaterial} attach="material" />
        </mesh>
      ))}

      <mesh position={[0, 0.57, -0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.68, 10]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.57, 0.16]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.68, 10]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>

      <mesh geometry={gableGeometry} position={[0, 0.58, -0.24]} castShadow>
        <primitive object={woodMaterial} attach="material" />
      </mesh>

      <mesh position={[-0.155, 0.7, -0.03]} rotation={[0, 0, 0.42]} castShadow>
        <boxGeometry args={[0.44, 0.022, 0.5]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>
      <mesh position={[0.155, 0.7, -0.03]} rotation={[0, 0, -0.42]} castShadow>
        <boxGeometry args={[0.44, 0.022, 0.5]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>

      <mesh position={[-0.171, 0.72, -0.03]} rotation={[0, 0, 0.42]}>
        <boxGeometry args={[0.45, 0.026, 0.51]} />
        <primitive object={snowCapMaterial} attach="material" />
      </mesh>
      <mesh position={[0.171, 0.72, -0.03]} rotation={[0, 0, -0.42]}>
        <boxGeometry args={[0.45, 0.026, 0.51]} />
        <primitive object={snowCapMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0.85, -0.03]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.52, 10]} />
        <primitive object={woodDarkMaterial} attach="material" />
      </mesh>

      <group position={[0.16, 0.52, 0.2]}>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.1, 6]} />
          <primitive object={woodDarkMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[0.05, 0.07, 0.05]} />
          <primitive object={lanternGlassMaterial} attach="material" />
        </mesh>
        <pointLight
          position={[0, -0.02, 0]}
          intensity={0.2}
          distance={1.2}
          decay={2}
          color="#ffb347"
        />
      </group>
    </group>
  )
}
