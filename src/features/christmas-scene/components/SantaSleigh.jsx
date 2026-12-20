import { useMemo } from 'react'

export default function SantaSleigh({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const sleighGifts = useMemo(
    () => [
      { position: [-0.38, 0.28, 0.1], size: [0.22, 0.2, 0.2], color: '#2f8f6b', ribbon: '#ffd166' },
      { position: [-0.55, 0.24, -0.12], size: [0.18, 0.16, 0.18], color: '#c94b4b', ribbon: '#ffe7c2' },
      { position: [-0.2, 0.22, -0.18], size: [0.16, 0.14, 0.16], color: '#4a90e2', ribbon: '#ffd166' },
    ],
    [],
  )

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.95, 0.28, 0.55]} />
        <meshStandardMaterial color="#c43c3c" roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.82, 0.2, 0.44]} />
        <meshStandardMaterial color="#a92f2f" roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0.52, 0.16, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.26, 0.34, 0.52]} />
        <meshStandardMaterial color="#c43c3c" roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh position={[0.68, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.12, 0.035, 10, 18, Math.PI]} />
        <meshStandardMaterial color="#ffd166" roughness={0.3} metalness={0.6} />
      </mesh>

      <mesh position={[0, 0.18, 0.285]}>
        <boxGeometry args={[0.98, 0.05, 0.02]} />
        <meshStandardMaterial color="#ffd166" roughness={0.25} metalness={0.7} emissive="#ffcc66" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0.18, -0.285]}>
        <boxGeometry args={[0.98, 0.05, 0.02]} />
        <meshStandardMaterial color="#ffd166" roughness={0.25} metalness={0.7} emissive="#ffcc66" emissiveIntensity={0.25} />
      </mesh>

      {[-0.2, 0.2].map((z) => (
        <group key={z} position={[0, -0.22, z]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 1.15, 10]} />
            <meshStandardMaterial color="#e6c97a" roughness={0.25} metalness={0.75} />
          </mesh>
          <mesh position={[0.6, 0.1, 0]} rotation={[0, 0, -0.7]}>
            <cylinderGeometry args={[0.028, 0.028, 0.28, 10]} />
            <meshStandardMaterial color="#e6c97a" roughness={0.25} metalness={0.75} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.06, 0.18, 0.04]} />
            <meshStandardMaterial color="#d8b86a" roughness={0.35} metalness={0.6} />
          </mesh>
          <mesh position={[-0.38, 0.08, 0]}>
            <boxGeometry args={[0.06, 0.18, 0.04]} />
            <meshStandardMaterial color="#d8b86a" roughness={0.35} metalness={0.6} />
          </mesh>
        </group>
      ))}

      <mesh position={[0.12, 0.42, 0]} castShadow>
        <coneGeometry args={[0.24, 0.42, 16]} />
        <meshStandardMaterial color="#e43b3b" roughness={0.55} />
      </mesh>
      <mesh position={[0.12, 0.24, 0]}>
        <cylinderGeometry args={[0.24, 0.27, 0.05, 16]} />
        <meshStandardMaterial color="#fff8f2" roughness={0.9} />
      </mesh>
      <mesh position={[0.12, 0.34, 0]}>
        <cylinderGeometry args={[0.2, 0.23, 0.07, 16]} />
        <meshStandardMaterial color="#2a1a12" roughness={0.7} />
      </mesh>
      <mesh position={[0.12, 0.34, 0.22]}>
        <boxGeometry args={[0.08, 0.07, 0.02]} />
        <meshStandardMaterial color="#ffd166" roughness={0.25} metalness={0.8} />
      </mesh>
      <mesh position={[0.12, 0.7, 0]} castShadow>
        <sphereGeometry args={[0.145, 16, 16]} />
        <meshStandardMaterial color="#f6d7bf" roughness={0.55} />
      </mesh>
      <mesh position={[0.12, 0.6, 0.07]}>
        <sphereGeometry args={[0.13, 14, 14]} />
        <meshStandardMaterial color="#fff8f2" roughness={0.95} />
      </mesh>
      <mesh position={[0.16, 0.73, 0.125]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshStandardMaterial color="#2a1a12" />
      </mesh>
      <mesh position={[0.08, 0.73, 0.125]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshStandardMaterial color="#2a1a12" />
      </mesh>
      <mesh position={[0.12, 0.69, 0.15]}>
        <sphereGeometry args={[0.028, 10, 10]} />
        <meshStandardMaterial color="#e89b96" roughness={0.5} />
      </mesh>
      <mesh position={[0.17, 0.68, 0.12]}>
        <sphereGeometry args={[0.024, 10, 10]} />
        <meshStandardMaterial color="#f2b8b2" roughness={0.6} />
      </mesh>
      <mesh position={[0.07, 0.68, 0.12]}>
        <sphereGeometry args={[0.024, 10, 10]} />
        <meshStandardMaterial color="#f2b8b2" roughness={0.6} />
      </mesh>
      <mesh position={[0.12, 0.88, -0.01]} rotation={[0.18, 0, 0]}>
        <coneGeometry args={[0.14, 0.36, 16]} />
        <meshStandardMaterial color="#e43b3b" roughness={0.5} />
      </mesh>
      <mesh position={[0.12, 0.78, 0.01]}>
        <torusGeometry args={[0.13, 0.05, 10, 20]} />
        <meshStandardMaterial color="#fff8f2" roughness={0.9} />
      </mesh>
      <mesh position={[0.12, 1.05, -0.08]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#fff8f2" roughness={0.9} />
      </mesh>
      <mesh position={[0.34, 0.5, 0.08]} rotation={[0.4, 0.2, -0.9]}>
        <capsuleGeometry args={[0.05, 0.22, 6, 10]} />
        <meshStandardMaterial color="#d94141" roughness={0.55} />
      </mesh>
      <mesh position={[0.46, 0.62, 0.16]}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.9} />
      </mesh>

      <mesh position={[-0.28, 0.38, 0]} castShadow>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshStandardMaterial color="#8b5a3c" roughness={0.85} />
      </mesh>

      {sleighGifts.map((gift, index) => (
        <group key={index} position={gift.position}>
          <mesh castShadow>
            <boxGeometry args={gift.size} />
            <meshStandardMaterial color={gift.color} roughness={0.5} metalness={0.1} />
          </mesh>
          <mesh>
            <boxGeometry args={[gift.size[0] + 0.01, gift.size[1] + 0.01, gift.size[2] * 0.18]} />
            <meshStandardMaterial color={gift.ribbon} roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh>
            <boxGeometry args={[gift.size[0] * 0.18, gift.size[1] + 0.01, gift.size[2] + 0.01]} />
            <meshStandardMaterial color={gift.ribbon} roughness={0.3} metalness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
