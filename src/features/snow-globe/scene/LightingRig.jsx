import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LIGHTING } from './sceneConfig'
import { sceneBus } from '../state/sceneBus'

export default function LightingRig({ shadows = false }) {
  const ambientRef = useRef(null)
  const keyRef = useRef(null)
  const fillRef = useRef(null)
  const rimRef = useRef(null)

  useFrame((_, delta) => {
    const entrance = LIGHTING.key.entrance + (1 - LIGHTING.key.entrance) * sceneBus.entrance
    const on = sceneBus.lightsOn
    const targetAmbient = on ? LIGHTING.ambient.intensity : 0.08
    const targetKey = on ? LIGHTING.key.intensity * entrance : 18 * entrance
    const targetFill = on ? LIGHTING.fill.intensity : 0.12
    const targetRim = on ? LIGHTING.rim.intensity : 10
    const damp = 1 - Math.exp(-5 * delta)

    if (ambientRef.current) ambientRef.current.intensity = THREE.MathUtils.lerp(ambientRef.current.intensity, targetAmbient, damp)
    if (keyRef.current) keyRef.current.intensity = THREE.MathUtils.lerp(keyRef.current.intensity, targetKey, damp)
    if (fillRef.current) fillRef.current.intensity = THREE.MathUtils.lerp(fillRef.current.intensity, targetFill, damp)
    if (rimRef.current) rimRef.current.intensity = THREE.MathUtils.lerp(rimRef.current.intensity, targetRim, damp)
  })

  return (
    <>
      <ambientLight ref={ambientRef} intensity={LIGHTING.ambient.intensity} color={LIGHTING.ambient.color} />

      <spotLight
        ref={keyRef}
        position={LIGHTING.key.position}
        angle={LIGHTING.key.angle}
        penumbra={LIGHTING.key.penumbra}
        decay={LIGHTING.key.decay}
        distance={LIGHTING.key.distance}
        intensity={LIGHTING.key.intensity * LIGHTING.key.entrance}
        color={LIGHTING.key.color}
        castShadow={shadows}
        shadow-mapSize={[LIGHTING.key.mapSize, LIGHTING.key.mapSize]}
        shadow-bias={LIGHTING.key.bias}
        shadow-normalBias={LIGHTING.key.normalBias}
      />

      <directionalLight
        ref={fillRef}
        position={LIGHTING.fill.position}
        intensity={LIGHTING.fill.intensity}
        color={LIGHTING.fill.color}
      />

      <pointLight
        ref={rimRef}
        position={LIGHTING.rim.position}
        intensity={LIGHTING.rim.intensity}
        distance={LIGHTING.rim.distance}
        decay={LIGHTING.rim.decay}
        color={LIGHTING.rim.color}
      />
    </>
  )
}
