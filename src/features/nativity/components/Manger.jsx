import { woodMaterial, woodDarkMaterial, strawMaterial } from '../materials/figurineMaterials'

export default function Manger({ position }) {
  return (
    <group position={position}>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.11, 0, 0]}>
          <mesh position={[0, 0.07, 0.05]} rotation={[0.5, 0, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 8]} />
            <primitive object={woodDarkMaterial} attach="material" />
          </mesh>
          <mesh position={[0, 0.07, -0.05]} rotation={[-0.5, 0, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 8]} />
            <primitive object={woodDarkMaterial} attach="material" />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.3, 0.03, 0.17]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.175, 0.082]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 0.06, 0.016]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.175, -0.082]} rotation={[-0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 0.06, 0.016]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0.19, 0]}>
        <boxGeometry args={[0.28, 0.035, 0.15]} />
        <primitive object={strawMaterial} attach="material" />
      </mesh>
    </group>
  )
}
