import { useMemo } from 'react'
import { createLathe } from '../models/figureGeometry'
import { swaddleMaterial, skinMaterial } from '../materials/figurineMaterials'

const BODY = [
  [0, 0],
  [0.05, 0],
  [0.052, 0.02],
  [0.048, 0.05],
  [0.04, 0.07],
  [0.03, 0.078],
  [0, 0.08],
]

export default function BabyJesus({ position }) {
  const bodyGeometry = useMemo(() => createLathe(BODY, 24), [])

  return (
    <group position={position} rotation={[0, 0.3, 0]}>
      <mesh geometry={bodyGeometry} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <primitive object={swaddleMaterial} attach="material" />
      </mesh>
      <mesh position={[0.085, 0.03, 0]} castShadow>
        <sphereGeometry args={[0.042, 20, 16]} />
        <primitive object={skinMaterial} attach="material" />
      </mesh>
      <mesh position={[0.1, 0.045, 0.02]} scale={[1, 0.5, 0.6]}>
        <sphereGeometry args={[0.03, 16, 12]} />
        <meshStandardMaterial color="#c99a6b" roughness={0.9} />
      </mesh>
    </group>
  )
}
