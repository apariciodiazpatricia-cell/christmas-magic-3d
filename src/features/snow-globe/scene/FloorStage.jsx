import * as THREE from 'three'
import { MeshReflectorMaterial } from '@react-three/drei'
import { FLOOR } from './sceneConfig'

export default function FloorStage({ reflector = false, shadows = false }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR.y, 0]} receiveShadow={shadows}>
        <circleGeometry args={[FLOOR.radius, FLOOR.segments]} />
        {reflector ? (
          <MeshReflectorMaterial {...FLOOR.reflector} />
        ) : (
          <meshStandardMaterial {...FLOOR.plain} />
        )}
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR.y + 0.015, 0]}>
        <circleGeometry args={[FLOOR.glowRadius, FLOOR.glowSegments]} />
        <meshBasicMaterial
          color={FLOOR.glowColor}
          transparent
          opacity={FLOOR.glowOpacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
