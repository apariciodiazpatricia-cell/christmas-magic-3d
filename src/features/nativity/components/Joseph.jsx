import { useMemo } from 'react'
import { createLathe, createCap } from '../models/figureGeometry'
import {
  josephRobeMaterial,
  josephCloakMaterial,
  tunicCreamMaterial,
  skinMaterial,
  hairMaterial,
  eyeMaterial,
  woodDarkMaterial,
} from '../materials/figurineMaterials'

const ROBE = [
  [0, 0],
  [0.15, 0],
  [0.145, 0.06],
  [0.125, 0.18],
  [0.105, 0.32],
  [0.095, 0.44],
  [0.1, 0.5],
  [0.085, 0.54],
  [0.05, 0.56],
  [0, 0.56],
]

const CLOAK = [
  [0.13, 0.02],
  [0.16, 0.1],
  [0.15, 0.26],
  [0.13, 0.4],
  [0.12, 0.5],
  [0.1, 0.55],
]

export default function Joseph({ position }) {
  const robeGeometry = useMemo(() => createLathe(ROBE, 36), [])
  const cloakGeometry = useMemo(() => createLathe(CLOAK, 36), [])
  const hairGeometry = useMemo(() => createCap(0.082, Math.PI * 0.62), [])
  const beardGeometry = useMemo(() => createCap(0.07, Math.PI * 0.5), [])

  return (
    <group position={position} rotation={[0, 0.38, 0]}>
      <mesh geometry={robeGeometry} castShadow>
        <primitive object={josephRobeMaterial} attach="material" />
      </mesh>
      <mesh geometry={cloakGeometry} position={[0, 0, 0]} castShadow>
        <primitive object={josephCloakMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.5, 0.08]} castShadow>
        <boxGeometry args={[0.07, 0.16, 0.02]} />
        <primitive object={tunicCreamMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0.63, 0]} castShadow>
        <sphereGeometry args={[0.075, 24, 18]} />
        <primitive object={skinMaterial} attach="material" />
      </mesh>
      <mesh geometry={hairGeometry} position={[0, 0.64, 0]} rotation={[-0.25, 0, 0]} castShadow>
        <primitive object={hairMaterial} attach="material" />
      </mesh>
      <mesh
        geometry={beardGeometry}
        position={[0, 0.615, 0.012]}
        rotation={[0.85, 0, 0]}
        castShadow
      >
        <primitive object={hairMaterial} attach="material" />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.03, 0.645, 0.066]}>
          <sphereGeometry args={[0.009, 10, 8]} />
          <primitive object={eyeMaterial} attach="material" />
        </mesh>
      ))}

      <mesh position={[0.13, 0.42, 0.04]} rotation={[0.15, 0, -0.35]} castShadow>
        <capsuleGeometry args={[0.032, 0.16, 6, 12]} />
        <primitive object={josephCloakMaterial} attach="material" />
      </mesh>
      <mesh position={[-0.13, 0.42, 0.04]} rotation={[0.15, 0, 0.35]} castShadow>
        <capsuleGeometry args={[0.032, 0.16, 6, 12]} />
        <primitive object={josephCloakMaterial} attach="material" />
      </mesh>

      <group position={[0.19, 0, 0.06]} rotation={[0.06, 0, -0.05]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <cylinderGeometry args={[0.014, 0.017, 0.72, 8]} />
          <primitive object={woodDarkMaterial} attach="material" />
        </mesh>
        <mesh position={[0.04, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.04, 0.014, 8, 16, Math.PI]} />
          <primitive object={woodDarkMaterial} attach="material" />
        </mesh>
      </group>
    </group>
  )
}
