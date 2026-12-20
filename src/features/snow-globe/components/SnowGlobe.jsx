import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { GLOBE, TIMING } from '../scene/sceneConfig'
import { sceneBus } from '../state/sceneBus'
import { easeOutBack, easeOutCubic } from '../../../utils/math'
import GlassSphere from './GlassSphere'
import GlobeBase from './GlobeBase'
import InteriorGround from './InteriorGround'
import ShootingStar from './ShootingStar'
import Snowfall from './Snowfall'
import ChristmasScene from '../../christmas-scene/components/ChristmasScene'

export default function SnowGlobe({
  reducedMotion = false,
  transmissionSamples = 6,
  snowCount = 700,
  snowEnabled = true,
  entered = true,
}) {
  const groupRef = useRef(null)
  const timelineRef = useRef({ running: false, elapsed: 0, started: false })

  useEffect(() => {
    if (!entered) return
    const timeline = timelineRef.current
    if (timeline.started) return
    timeline.started = true

    if (reducedMotion) {
      sceneBus.entrance = 1
      return
    }

    timeline.running = true
  }, [entered, reducedMotion])

  useFrame((state, delta) => {
    const timeline = timelineRef.current

    if (timeline.running) {
      timeline.elapsed += delta
      const progress = Math.min(1, timeline.elapsed / TIMING.entrance)
      sceneBus.entrance = easeOutCubic(progress)
      if (progress >= 1) timeline.running = false
    }

    const group = groupRef.current
    if (!group) return

    const entrance = sceneBus.entrance
    const settled = easeOutCubic(entrance)
    const time = state.clock.elapsedTime

    group.scale.setScalar(0.3 + 0.7 * easeOutBack(entrance))
    group.rotation.y = (1 - settled) * 1.35

    const bob =
      reducedMotion || entrance < 1 ? 0 : Math.sin(time * TIMING.bobSpeed) * TIMING.bobAmount
    group.position.y = (1 - settled) * 0.7 + bob

    sceneBus.shake = Math.max(0, sceneBus.shake - delta * (reducedMotion ? 1.2 : 0.55))

    const shake = reducedMotion ? 0 : sceneBus.shake
    if (shake > 0.001) {
      group.rotation.z = Math.sin(time * 26) * 0.05 * shake
      group.rotation.x = Math.cos(time * 23) * 0.035 * shake
    } else {
      group.rotation.z = 0
      group.rotation.x = 0
    }
  })

  return (
    <>
      <group ref={groupRef}>
        <InteriorGround />
        <GlobeBase />
        <ChristmasScene groundY={GLOBE.groundY} />
        {snowEnabled ? <Snowfall variant="inner" count={snowCount} reducedMotion={reducedMotion} /> : null}
        <GlassSphere radius={GLOBE.radius} samples={transmissionSamples} />
      </group>
      <ShootingStar radius={GLOBE.radius + 0.22} reducedMotion={reducedMotion} />
    </>
  )
}
