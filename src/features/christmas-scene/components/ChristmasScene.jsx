import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneBus } from '../../snow-globe/state/sceneBus'
import ChristmasTree from './ChristmasTree'
import TreeStar from './TreeStar'
import GiftPile from './GiftPile'
import SantaSleigh from './SantaSleigh'

export default function ChristmasScene({ groundY }) {
  const treeX = 0.18
  const treeZ = -0.1
  const treeScale = 0.82
  const treeTopY = groundY + 1.34 * treeScale
  const warmRef = useRef(null)
  const fillRef = useRef(null)

  useFrame((_, delta) => {
    const on = sceneBus.lightsOn
    const damp = 1 - Math.exp(-5 * delta)
    if (warmRef.current) warmRef.current.intensity = THREE.MathUtils.lerp(warmRef.current.intensity, on ? 0.9 : 0.08, damp)
    if (fillRef.current) fillRef.current.intensity = THREE.MathUtils.lerp(fillRef.current.intensity, on ? 0.45 : 0.04, damp)
  })

  return (
    <group>
      <ChristmasTree position={[treeX, groundY, treeZ]} scale={treeScale} />
      <TreeStar position={[treeX, treeTopY + 0.06, treeZ]} />
      <GiftPile groundY={groundY} />
      <SantaSleigh
        position={[-0.18, groundY + 0.075, 0.44]}
        rotation={[0, 0.7, 0]}
        scale={0.26}
      />
      <pointLight ref={warmRef} position={[treeX, groundY + 0.8, treeZ + 0.2]} intensity={0.9} distance={2.2} color="#ffd9a0" />
      <pointLight ref={fillRef} position={[treeX, groundY + 0.35, 0.35]} intensity={0.45} distance={1.8} color="#ffe6bd" />
    </group>
  )
}
