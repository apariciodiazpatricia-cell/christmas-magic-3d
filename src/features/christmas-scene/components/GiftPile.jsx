const GIFTS = [
  { position: [-0.42, 0.13, 0.2], rotation: -0.3, size: [0.22, 0.2, 0.22], color: '#1d3a6b', ribbon: '#ffd166' },
  { position: [0.34, 0.1, 0.36], rotation: 0.45, size: [0.18, 0.16, 0.18], color: '#0e5b45', ribbon: '#ffd166' },
  { position: [0.08, 0.085, 0.38], rotation: 0.12, size: [0.16, 0.14, 0.16], color: '#8b2f3a', ribbon: '#ffe7c2' },
  { position: [-0.52, 0.075, 0.0], rotation: 0.7, size: [0.14, 0.12, 0.14], color: '#6b4aa8', ribbon: '#ffd166' },
]

function Gift({ position, rotation, size, color, ribbon }) {
  const [width, height, depth] = size

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.12} />
      </mesh>
      <mesh>
        <boxGeometry args={[width * 0.18, height + 0.01, depth + 0.01]} />
        <meshStandardMaterial color={ribbon} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh>
        <boxGeometry args={[width + 0.01, height + 0.01, depth * 0.18]} />
        <meshStandardMaterial color={ribbon} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, height / 2 + 0.02, 0]}>
        <boxGeometry args={[width + 0.04, 0.04, depth + 0.04]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.15} />
      </mesh>
      <mesh position={[-0.03, height / 2 + 0.05, 0]} rotation={[Math.PI / 2, 0, 0.5]}>
        <torusGeometry args={[0.028, 0.009, 8, 18]} />
        <meshStandardMaterial color={ribbon} metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0.03, height / 2 + 0.05, 0]} rotation={[Math.PI / 2, 0, -0.5]}>
        <torusGeometry args={[0.028, 0.009, 8, 18]} />
        <meshStandardMaterial color={ribbon} metalness={0.75} roughness={0.28} />
      </mesh>
    </group>
  )
}

export default function GiftPile({ groundY }) {
  return (
    <group>
      {GIFTS.map((gift, index) => (
        <Gift
          key={index}
          position={[gift.position[0], groundY + gift.position[1], gift.position[2]]}
          rotation={gift.rotation}
          size={gift.size}
          color={gift.color}
          ribbon={gift.ribbon}
        />
      ))}
    </group>
  )
}
