import { Suspense, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { CAMERA, CONTENT, FOG, QUALITY } from './sceneConfig'
import { sceneBus } from '../state/sceneBus'
import SkyDome from './SkyDome'
import FloorStage from './FloorStage'
import EnvironmentRig from './EnvironmentRig'
import LightingRig from './LightingRig'
import SnowGlobe from '../components/SnowGlobe'
import PostEffects from './PostEffects'
import Snowfall from '../components/Snowfall'

const HALF_FOV_RAD = (CAMERA.fov * Math.PI) / 360

function GlobeCamera({ autoRotate }) {
  const camera = useThree((state) => state.camera)
  const width = useThree((state) => state.size.width)
  const height = useThree((state) => state.size.height)

  useEffect(() => {
    const aspect = width / height
    const tanHalfFov = Math.tan(HALF_FOV_RAD)
    const halfUp = (CONTENT.maxY - CAMERA.targetY) * CAMERA.margin
    const halfDown = (CAMERA.targetY - CONTENT.minY) * CAMERA.margin
    const halfHeight = Math.max(halfUp, halfDown)
    const halfWidth = (CONTENT.width / 2) * CAMERA.margin
    const distanceByHeight = halfHeight / tanHalfFov
    const distanceByWidth = halfWidth / (tanHalfFov * aspect)
    const distance = Math.max(distanceByHeight, distanceByWidth)

    camera.position.set(0, CAMERA.targetY + CAMERA.lift, distance)
    camera.lookAt(0, CAMERA.targetY, 0)
    camera.updateProjectionMatrix()
  }, [camera, width, height])

  return (
    <OrbitControls
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.55}
      minDistance={3.2}
      maxDistance={8.5}
      minPolarAngle={Math.PI * 0.28}
      maxPolarAngle={Math.PI * 0.72}
      target={[0, CAMERA.targetY, 0]}
      autoRotate={autoRotate}
      autoRotateSpeed={0.35}
    />
  )
}

function EntranceTracker() {
  const clock = useThree((state) => state.clock)

  useEffect(() => {
    sceneBus.entranceStart = clock.elapsedTime
  }, [clock])

  return null
}

function ContextGuard() {
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    const canvas = gl.domElement
    const handleLost = (event) => event.preventDefault()
    canvas.addEventListener('webglcontextlost', handleLost, false)
    return () => canvas.removeEventListener('webglcontextlost', handleLost, false)
  }, [gl])

  return null
}

export default function ExperienceCanvas({ tier, reducedMotion, snowEnabled = true, autoRotate = false, entered = true }) {
  const preset = QUALITY[tier] || QUALITY.medium
  const dprMax = reducedMotion ? Math.min(preset.dprMax, 1.5) : preset.dprMax

  return (
    <Canvas
      className="experience-canvas"
      dpr={[1, dprMax]}
      shadows={preset.shadows}
      gl={{ antialias: preset.antialias, alpha: false, powerPreference: 'high-performance' }}
      camera={{ fov: CAMERA.fov, near: 0.1, far: 80, position: [0, 0.1, 6.5] }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.FogExp2(FOG.color, FOG.density)
      }}
    >
      <GlobeCamera autoRotate={autoRotate && !reducedMotion} />
      <EntranceTracker />
      <ContextGuard />
      <Suspense fallback={null}>
        <SkyDome />
        <FloorStage preset={preset} />
        <EnvironmentRig preset={preset} />
        <LightingRig preset={preset} />
        <SnowGlobe reducedMotion={reducedMotion} snowCount={preset.snowCount} snowEnabled={snowEnabled} entered={entered} />
        {snowEnabled ? <Snowfall variant="outer" count={350} reducedMotion={reducedMotion} /> : null}
        <PostEffects preset={preset} />
      </Suspense>
    </Canvas>
  )
}
