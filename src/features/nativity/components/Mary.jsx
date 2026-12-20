import { useMemo } from 'react'
import { createLathe } from '../models/figureGeometry'
import { maryRobeMaterial, veilMaterial, skinMaterial, eyeMaterial } from '../materials/figurineMaterials'

const ROBE = [
  [0, 0],
  [0.2, 0],
  [0.185, 0.05],
  [0.155, 0.15],
  [0.125, 0.26],
  [0.105, 0.34],
  [0.09, 0.39],
  [0.065, 0.42],
  [0, 0.43],
]

const MANTLE = [
  [0.07, 0.16],
  [0.11, 0.2],
  [0.145, 0.28],
  [0.145, 0.36],
  [0.12, 0.42],
  [0.075, 0.45],
  [0, 0.46],
]

export default function Mary({ position }) {
  const robeGeometry = useMemo(() => createLathe(ROBE, 40), [])
  const mantleGeometry = useMemo(() => createLathe(MANTLE, 40), [])

  return (
    <group position={position} rotation={[0, -0.38, 0]}>
      <mesh geometry={robeGeometry} castShadow>
        <primitive object={maryRobeMaterial} attach="material" />
      </mesh>

      <mesh geometry={mantleGeometry} position={[0, 0.01, -0.01]} castShadow>
        <primitive object={veilMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0.34, -0.1]} rotation={[0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.2, 0.3, 0.025]} />
        <primitive object={veilMaterial} attach="material" />
      </mesh>

      <group position={[0, 0.49, 0.01]} rotation={[0.18, 0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.064, 28, 20]} />
          <primitive object={skinMaterial} attach="material" />
        </mesh>

        <mesh position={[0, 0, -0.004]} castShadow>
          <sphereGeometry args={[0.074, 28, 20, Math.PI * 0.55, Math.PI * 0.9, 0, Math.PI * 0.7]} />
          <primitive object={veilMaterial} attach="material" />
        </mesh>

        <mesh position={[0, 0.018, -0.01]} rotation={[-0.25, 0, 0]} castShadow>
          <sphereGeometry args={[0.076, 24, 16, Math.PI * 0.55, Math.PI * 0.9, 0, Math.PI * 0.4]} />
          <primitive object={veilMaterial} attach="material" />
        </mesh>

        {[-1, 1].map((side) => (
          <mesh key={`eye-${side}`} position={[side * 0.022, 0.01, 0.061]}>
            <sphereGeometry args={[0.007, 10, 8]} />
            <primitive object={eyeMaterial} attach="material" />
          </mesh>
        ))}

        {[-1, 1].map((side) => (
          <mesh key={`brow-${side}`} position={[side * 0.022, 0.022, 0.059]} rotation={[0, 0, side * 0.12]}>
            <boxGeometry args={[0.016, 0.003, 0.004]} />
            <primitive object={eyeMaterial} attach="material" />
          </mesh>
        ))}

        <mesh position={[0, -0.008, 0.063]}>
          <sphereGeometry args={[0.005, 8, 8]} />
          <primitive object={skinMaterial} attach="material" />
        </mesh>
      </group>

      <mesh position={[-0.06, 0.31, 0.12]} rotation={[1.1, 0.2, 0.28]} castShadow>
        <capsuleGeometry args={[0.025, 0.1, 6, 12]} />
        <primitive object={veilMaterial} attach="material" />
      </mesh>
      <mesh position={[0.06, 0.31, 0.12]} rotation={[1.1, -0.2, -0.28]} castShadow>
        <capsuleGeometry args={[0.025, 0.1, 6, 12]} />
        <primitive object={veilMaterial} attach="material" />
      </mesh>

      <mesh position={[-0.018, 0.275, 0.17]} rotation={[0.15, 0, 0.2]} castShadow>
        <capsuleGeometry args={[0.016, 0.045, 6, 10]} />
        <primitive object={skinMaterial} attach="material" />
      </mesh>
      <mesh position={[0.018, 0.275, 0.17]} rotation={[0.15, 0, -0.2]} castShadow>
        <capsuleGeometry args={[0.016, 0.045, 6, 10]} />
        <primitive object={skinMaterial} attach="material" />
      </mesh>
    </group>
  )
}
