import { Suspense, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import SnowGlobe from '../components/SnowGlobe'
import SkyDome from './SkyDome'
import LightingRig from './LightingRig'
import EnvironmentRig from './EnvironmentRig'
import FloorStage from './FloorStage'
import PostEffects from './PostEffects'
import GlobeCamera from './GlobeCamera'
import { CAMERA, FLOOR, FOG, QUALITY } from './sceneConfig'

export default function ExperienceCanvas({ tier = 'high', reducedMotion = false }) {
  const preset = QUALITY[tier]

  const handleCreated = useCallback(({ gl, scene }) => {
    gl.toneMapping = THREE.ACESFilmicToneMapping
    gl.toneMappingExposure = 1.0
    scene.fog = new THREE.FogExp2(FOG.color, FOG.density)
  }, [])

  return (
    <Canvas
      dpr={preset.dpr}
      shadows={{ enabled: preset.shadows, type: THREE.PCFShadowMap }}
      gl={{
        antialias: preset.antialias,
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
      }}
      camera={{ fov: CAMERA.fov, near: 0.1, far: 90 }}
      onCreated={handleCreated}
    >
      <Suspense fallback={null}>
        <SkyDome reducedMotion={reducedMotion} />
        <LightingRig shadows={preset.shadows} />
        <EnvironmentRig resolution={preset.environmentResolution} />
        <FloorStage reflector={preset.reflector} shadows={preset.shadows} />
        <GlobeCamera />
        <SnowGlobe reducedMotion={reducedMotion} transmissionSamples={preset.transmissionSamples} />

        {!preset.shadows ? (
          <ContactShadows
            position={[0, FLOOR.y + 0.01, 0]}
            scale={FLOOR.contact.scale}
            blur={FLOOR.contact.blur}
            opacity={FLOOR.contact.opacity}
            far={FLOOR.contact.far}
            resolution={FLOOR.contact.resolution}
            color={FLOOR.contact.color}
          />
        ) : null}

        <PostEffects enabled={preset.post} multisampling={preset.multisampling} />
      </Suspense>
    </Canvas>
  )
}
