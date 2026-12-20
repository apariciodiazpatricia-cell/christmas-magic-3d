import Stable from './Stable'
import Manger from './Manger'
import BabyJesus from './BabyJesus'
import Joseph from './Joseph'
import Mary from './Mary'

export default function NativityScene({ groundY }) {
  return (
    <group>
      <Stable groundY={groundY} />
      <Joseph position={[-0.22, groundY, 0.08]} />
      <Mary position={[0.22, groundY, 0.1]} />
      <Manger position={[0, groundY, 0.18]} />
      <BabyJesus position={[0.02, groundY + 0.235, 0.18]} />
      <pointLight
        position={[0, groundY + 0.8, 0.2]}
        intensity={0.35}
        distance={3.2}
        decay={2}
        color="#ffd9a0"
      />
      <pointLight
        position={[0, groundY + 0.6, 0.5]}
        intensity={0.12}
        distance={1.5}
        decay={2}
        color="#ffe0b0"
      />
    </group>
  )
}
